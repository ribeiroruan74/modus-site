# MODUS / PROJECT DISCOVERY

Formulário rápido (uma etapa) na seção **Contato** da página inicial (`#contato`): interesse, nome, WhatsApp, empresa, e-mail e mensagem opcionais.

## Fluxo

1. O navegador envia o JSON para `POST /api/discovery` (`src/app/api/discovery/route.ts`).
2. A API valida tudo de novo no servidor (`src/lib/discovery.ts`), confere a origem, aplica limite de 5 envios a cada 10 minutos por IP e descarta bots pelo campo invisível.
3. Grava em `public.discovery_requests` no Supabase (projeto **modus-crm**) e, se configurado, encaminha o pedido ao webhook comercial.
4. O site só mostra a mensagem de sucesso se os dados chegaram a pelo menos um destino. Sem configuração, responde `503` e o formulário avisa que nada foi enviado.

## Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Variável | Obrigatória | Uso |
| --- | --- | --- |
| `SUPABASE_URL` | sim* | URL do projeto Supabase |
| `SUPABASE_ANON_KEY` | sim* | Chave publicável. A RLS só permite `insert` nessa tabela, ninguém lê com ela |
| `DISCOVERY_WEBHOOK_URL` | não | Encaminha cada pedido ao canal comercial (n8n, Make, Zapier, MODUS.LEADS) |
| `DISCOVERY_WEBHOOK_SECRET` | não | Enviado no cabeçalho `X-Modus-Secret` |

\* Supabase ou webhook: pelo menos um dos dois precisa estar configurado.

Estado atual na Vercel (projeto modus-site): `SUPABASE_URL` e `SUPABASE_ANON_KEY` configuradas para **Preview**.
Antes de publicar em produção, adicione as mesmas variáveis ao ambiente **Production**.
Nenhuma dessas variáveis usa `NEXT_PUBLIC_`, então nada vai para o navegador.

## Banco de dados

Migration: `supabase/migrations/20261215120000_discovery_requests.sql` (já aplicada no modus-crm em 15/12/2026).

- Registra data (`created_at`), origem (`source`, `page_url`, `referrer`, `utm`), consentimento (`consent`, `consent_at`, `privacy_version`).
- `interest` usa as mesmas categorias do CRM (`web`, `ai`, `flow`, `integrated`) mais `unknown`.
- `status` (`new` → `contacted` → `qualified` → `converted` / `archived`) e `company_id` permitem ligar o pedido a uma empresa do CRM (futuro MODUS.LEADS).
- `retention_review_at` marca a revisão de retenção em 12 meses, como diz a política de privacidade.
- Leitura e atualização: só usuários autenticados com perfil ativo em `public.profiles`.

## Integração com o CRM (modus-leads)

Migration `20261215160000_discovery_to_crm.sql`: o gatilho `discovery_requests_to_crm` cria, para cada pedido, uma empresa em `public.companies` (prioridade alta, próxima ação "Responder pedido do site"), os contatos de WhatsApp e e-mail em `public.contacts` e uma atividade com o resumo. Se já existir empresa com o mesmo WhatsApp ou e-mail, o pedido é ligado a ela. Se o CRM falhar, o pedido continua salvo em `discovery_requests`.

## LGPD

- Aviso de privacidade junto ao botão de envio, com link para `/privacidade`; o aceite e a versão da política ficam registrados.
- Sem mensagens de marketing automáticas.
- Ao mudar a política, atualize `PRIVACY_VERSION` em `src/lib/discovery.ts`.
