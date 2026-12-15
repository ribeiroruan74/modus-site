# MODUS / PROJECT DISCOVERY

Formulário em cinco etapas na seção **Contato** da página inicial (`#contato`).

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

## LGPD

- Consentimento obrigatório e desmarcado por padrão, com link para `/privacidade`.
- Sem mensagens de marketing automáticas.
- Ao mudar a política, atualize `PRIVACY_VERSION` em `src/lib/discovery.ts`.
