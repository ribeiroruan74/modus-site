import { PRIVACY_VERSION, emptyDiscovery, labelOf, validateDiscovery, type DiscoveryData } from "@/lib/discovery";

/**
 * POST /api/discovery
 * Recebe o MODUS / PROJECT DISCOVERY, valida no servidor e:
 *  1. grava no Supabase (tabela public.discovery_requests), se configurado;
 *  2. encaminha ao canal comercial (webhook), se configurado.
 * Só responde sucesso quando os dados foram efetivamente entregues a pelo menos
 * um destino. Nenhuma chave é exposta ao navegador.
 *
 * Variáveis (veja docs/project-discovery.md):
 *  SUPABASE_URL, SUPABASE_ANON_KEY, DISCOVERY_WEBHOOK_URL, DISCOVERY_WEBHOOK_SECRET
 */

const MAX_BODY = 16_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const str = (v: unknown, max = 3000) => (typeof v === "string" ? v.slice(0, max) : "");
const clean = (v: string) => v.trim() || null;

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // Apenas o próprio site pode enviar.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return json(403, { error: "forbidden" });
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) return json(413, { error: "too_large" });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) return json(429, { error: "rate_limited" });

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json(413, { error: "too_large" });
    raw = JSON.parse(text);
  } catch {
    return json(400, { error: "invalid_json" });
  }

  // Honeypot: bots preenchem campos invisíveis. Responde como aceito, sem gravar.
  if (str(raw.company_url_confirm)) return json(200, { ok: true });

  const data: DiscoveryData = {
    ...emptyDiscovery,
    interest: str(raw.interest, 20) as DiscoveryData["interest"],
    challenge: str(raw.challenge, 20) as DiscoveryData["challenge"],
    challengeOther: str(raw.challengeOther, 600),
    companyName: str(raw.companyName, 200),
    segment: str(raw.segment, 200),
    companySize: str(raw.companySize, 20) as DiscoveryData["companySize"],
    contactName: str(raw.contactName, 200),
    email: str(raw.email, 250),
    whatsapp: str(raw.whatsapp, 30),
    website: str(raw.website, 350),
    details: str(raw.details, 3100),
    consent: raw.consent === true,
  };

  const errors = validateDiscovery(data);
  if (Object.keys(errors).length) return json(422, { error: "invalid", fields: errors });

  const meta = (raw.meta ?? {}) as Record<string, unknown>;
  const utmIn = (meta.utm ?? {}) as Record<string, unknown>;
  const utm = Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
      .map((k) => [k, str(utmIn[k], 120)])
      .filter(([, v]) => v),
  );

  const record = {
    interest: data.interest,
    challenge: data.challenge || null,
    challenge_other: data.challenge === "other" ? clean(data.challengeOther) : null,
    company_name: data.companyName.trim(),
    segment: clean(data.segment),
    company_size: data.companySize || null,
    contact_name: data.contactName.trim(),
    email: data.email.trim().toLowerCase() || null,
    whatsapp: data.whatsapp.replace(/\D/g, "") || null,
    website: clean(data.website),
    details: clean(data.details),
    consent: true,
    privacy_version: PRIVACY_VERSION,
    source: "site",
    page_url: str(meta.pageUrl, 500) || null,
    referrer: str(meta.referrer, 500) || null,
    utm,
  };

  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  const webhookUrl = process.env.DISCOVERY_WEBHOOK_URL;

  if (!(supabaseUrl && supabaseKey) && !webhookUrl) {
    return json(503, { error: "not_configured" });
  }

  let stored = false;
  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/discovery_requests`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
      });
      stored = res.ok;
      if (!res.ok) console.error("[discovery] supabase", res.status, (await res.text()).slice(0, 300));
    } catch (err) {
      console.error("[discovery] supabase", err);
    }
  }

  // Canal comercial (n8n, Make, Zapier, Slack via automação, futuro MODUS.LEADS).
  let forwarded = false;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.DISCOVERY_WEBHOOK_SECRET ? { "X-Modus-Secret": process.env.DISCOVERY_WEBHOOK_SECRET } : {}),
        },
        body: JSON.stringify({
          type: "project_discovery",
          received_at: new Date().toISOString(),
          stored,
          ...record,
          labels: {
            interest: labelOf.interest(record.interest),
            challenge: record.challenge ? labelOf.challenge(record.challenge) : null,
            company_size: record.company_size ? labelOf.size(record.company_size) : null,
          },
        }),
        signal: AbortSignal.timeout(8000),
      });
      forwarded = res.ok;
      if (!res.ok) console.error("[discovery] webhook", res.status);
    } catch (err) {
      console.error("[discovery] webhook", err);
    }
  }

  if (!stored && !forwarded) return json(502, { error: "delivery_failed" });
  return json(201, { ok: true });
}
