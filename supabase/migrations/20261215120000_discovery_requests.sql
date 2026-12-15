-- MODUS / PROJECT DISCOVERY
-- Pedidos enviados pelo formulário de descoberta do site institucional.
-- O site grava com a chave pública (anon) por uma API Route no servidor.
-- A política abaixo permite APENAS inserir: ninguém lê os dados com essa chave.
-- A leitura fica para usuários autenticados do CRM (role "authenticated" ativa).

create table if not exists public.discovery_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- Etapa 1: área de interesse (mesmas categorias do CRM + "unknown")
  interest text not null check (interest in ('web', 'ai', 'flow', 'integrated', 'unknown')),
  -- Etapa 2: principal desafio
  challenge text not null check (challenge in ('site', 'automation', 'service', 'integration', 'sales', 'custom', 'other')),
  challenge_other text check (char_length(challenge_other) <= 500),

  -- Etapa 3: empresa
  company_name text not null check (char_length(trim(company_name)) between 2 and 160),
  segment text check (char_length(segment) <= 120),
  company_size text not null check (company_size in ('small', 'medium', 'mid_market')),

  -- Etapa 4: contato
  contact_name text not null check (char_length(trim(contact_name)) between 2 and 120),
  email text not null check (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  whatsapp text check (char_length(whatsapp) <= 20),
  website text check (char_length(website) <= 300),

  -- Etapa 5: detalhes
  details text check (char_length(details) <= 3000),

  -- LGPD
  consent boolean not null check (consent = true),
  consent_at timestamptz not null default now(),
  privacy_version text not null check (char_length(privacy_version) <= 20),

  -- Origem da solicitação
  source text not null default 'site' check (char_length(source) <= 40),
  page_url text check (char_length(page_url) <= 500),
  referrer text check (char_length(referrer) <= 500),
  utm jsonb not null default '{}'::jsonb,

  -- Acompanhamento comercial e futura integração com o MODUS.LEADS
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'converted', 'archived')),
  company_id uuid references public.companies(id) on delete set null,
  retention_review_at date not null default ((now() + interval '1 year'))::date
);

create index if not exists discovery_requests_created_at_idx on public.discovery_requests (created_at desc);
create index if not exists discovery_requests_status_idx on public.discovery_requests (status);
create index if not exists discovery_requests_company_id_idx on public.discovery_requests (company_id);

alter table public.discovery_requests enable row level security;

-- Site: só insere, com status inicial e sem vínculo com empresa.
drop policy if exists "site insere pedidos" on public.discovery_requests;
create policy "site insere pedidos" on public.discovery_requests
  for insert to anon
  with check (status = 'new' and company_id is null and consent = true);

-- CRM: membros ativos leem e atualizam.
drop policy if exists "membros leem pedidos" on public.discovery_requests;
create policy "membros leem pedidos" on public.discovery_requests
  for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.active));

drop policy if exists "membros atualizam pedidos" on public.discovery_requests;
create policy "membros atualizam pedidos" on public.discovery_requests
  for update to authenticated
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.active))
  with check (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.active));

revoke all on public.discovery_requests from anon;
grant insert on public.discovery_requests to anon;
grant select, update on public.discovery_requests to authenticated;
