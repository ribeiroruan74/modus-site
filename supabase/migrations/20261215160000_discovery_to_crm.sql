-- Project Discovery → CRM
-- 1. Formulário simplificado: desafio, porte e e-mail passam a ser opcionais.
-- 2. Cada pedido vira (ou se liga a) uma empresa no CRM, com contatos e uma
--    atividade, para aparecer na lista de leads do modus-leads.

alter table public.discovery_requests alter column challenge drop not null;
alter table public.discovery_requests alter column company_size drop not null;
alter table public.discovery_requests alter column email drop not null;
alter table public.discovery_requests drop constraint if exists discovery_requests_email_check;
alter table public.discovery_requests add constraint discovery_requests_email_check
  check (email is null or (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'));
alter table public.discovery_requests add constraint discovery_requests_contact_check
  check (email is not null or whatsapp is not null);

create or replace function public.discovery_to_crm()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_company uuid;
  v_phone text;
  v_email text := lower(nullif(trim(new.email), ''));
  v_interest text := case when new.interest in ('web', 'ai', 'flow', 'integrated') then new.interest end;
  v_interest_label text := case new.interest
    when 'web' then 'Desenvolvimento digital'
    when 'ai' then 'Inteligência artificial'
    when 'flow' then 'Automação e integrações'
    when 'integrated' then 'Solução integrada'
    else 'Ainda não sabe' end;
  v_summary text;
begin
  if new.whatsapp is not null then
    v_phone := regexp_replace(new.whatsapp, '\D', '', 'g');
    if length(v_phone) in (10, 11) then v_phone := '55' || v_phone; end if;
  end if;

  v_summary := concat_ws(E'\n',
    'Pedido recebido pelo site (Project Discovery).',
    'Interesse: ' || v_interest_label,
    'Responsável: ' || new.contact_name,
    case when v_phone is not null then 'WhatsApp: ' || new.whatsapp end,
    case when v_email is not null then 'E-mail: ' || v_email end,
    case when new.details is not null then 'Mensagem: ' || new.details end);

  begin
    -- Já existe empresa com este contato? Liga o pedido a ela.
    select ct.company_id into v_company
      from public.contacts ct
     where (ct.kind = 'email' and ct.normalized_value = v_email)
        or (ct.kind in ('whatsapp', 'phone') and ct.normalized_value = v_phone)
     limit 1;

    if v_company is null then
      insert into public.companies (name, segment, website_url, description, product_interest, priority, source, notes, next_action, next_action_at, created_by)
      values (new.company_name, new.segment, new.website, 'Pedido do site: ' || v_interest_label,
              v_interest, 'high', 'manual', v_summary, 'Responder pedido do site', now(), null)
      returning id into v_company;
    end if;

    if v_phone is not null then
      insert into public.contacts (company_id, kind, label, value, normalized_value, source_url, evidence, confidence, collected_at)
      values (v_company, 'whatsapp', new.contact_name, new.whatsapp, v_phone, new.page_url, 'Informado no formulário do site', 'high', new.created_at)
      on conflict (company_id, kind, normalized_value) do nothing;
    end if;
    if v_email is not null then
      insert into public.contacts (company_id, kind, label, value, normalized_value, source_url, evidence, confidence, collected_at)
      values (v_company, 'email', new.contact_name, v_email, v_email, new.page_url, 'Informado no formulário do site', 'high', new.created_at)
      on conflict (company_id, kind, normalized_value) do nothing;
    end if;

    insert into public.activities (company_id, type, description, user_id, metadata)
    values (v_company, 'note', v_summary, null,
            jsonb_build_object('source', 'site_discovery', 'discovery_id', new.id, 'interest', new.interest, 'utm', new.utm));

    update public.discovery_requests set company_id = v_company where id = new.id;
  exception when others then
    -- O pedido nunca se perde: se o CRM falhar, ele continua em discovery_requests.
    raise warning 'discovery_to_crm falhou para %: %', new.id, sqlerrm;
  end;
  return new;
end;
$$;

revoke all on function public.discovery_to_crm() from public, anon, authenticated;

drop trigger if exists discovery_requests_to_crm on public.discovery_requests;
create trigger discovery_requests_to_crm
  after insert on public.discovery_requests
  for each row execute function public.discovery_to_crm();
