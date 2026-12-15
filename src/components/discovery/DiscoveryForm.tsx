"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowRight, Check, Loader2, MessageCircle } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import {
  emptyDiscovery,
  interestOptions,
  labelOf,
  limits,
  maskPhone,
  validateDiscovery,
  type DiscoveryData,
  type DiscoveryErrors,
} from "@/lib/discovery";

const ease = [0.16, 1, 0.3, 1] as const;

type Status = "idle" | "sending" | "success" | "error" | "not-configured" | "rate-limited";
type Field = "contactName" | "whatsapp" | "companyName" | "email";

const inputCls =
  "w-full rounded-2xl border bg-carbon/60 px-4 py-3.5 text-base text-soft placeholder:text-soft/30 transition-[border-color,box-shadow] duration-300 focus:outline-none focus:ring-0";

/** Ordem de foco quando há erro. */
const order: (keyof DiscoveryData)[] = ["interest", "contactName", "whatsapp", "companyName", "email", "details"];

/** Mensagem pronta para continuar a conversa no WhatsApp da Modus. */
function whatsappSummary(d: DiscoveryData) {
  const n = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!n) return null;
  const text = [
    `Olá! Sou ${d.contactName.trim()}, da ${d.companyName.trim()}.`,
    `Acabei de enviar um pedido pelo site sobre ${labelOf.interest(d.interest).toLowerCase()}.`,
    d.details.trim() ? `Resumo: ${d.details.trim().slice(0, 400)}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}

export function DiscoveryForm() {
  const uid = useId();
  const reduced = useReducedMotion();
  const [d, setD] = useState<DiscoveryData>({ ...emptyDiscovery, consent: true });
  const [errors, setErrors] = useState<DiscoveryErrors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status !== "success" || !doneRef.current) return;
    doneRef.current.focus({ preventScroll: true });
    doneRef.current.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [status, reduced]);

  const set = <K extends keyof DiscoveryData>(k: K, v: DiscoveryData[K]) => {
    const next = { ...d, [k]: k === "whatsapp" ? maskPhone(String(v)) : v };
    setD(next);
    if (tried) setErrors(validateDiscovery(next));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setTried(true);
    const errs = validateDiscovery(d);
    setErrors(errs);
    const first = order.find((k) => errs[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = Object.fromEntries(
        ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].map((k) => [k, params.get(k) ?? ""]),
      );
      const res = await fetch("/api/discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...d,
          company_url_confirm: honeypot,
          meta: { pageUrl: window.location.href.split("#")[0], referrer: document.referrer, utm },
        }),
      });
      if (res.ok) {
        setStatus("success");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: DiscoveryErrors };
      if (res.status === 422 && body.fields) {
        setErrors(body.fields);
        setStatus("idle");
      } else if (res.status === 503 || body.error === "not_configured") setStatus("not-configured");
      else if (res.status === 429) setStatus("rate-limited");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const fieldErr = (k: keyof DiscoveryData) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} role="alert" className="mt-2 flex items-center gap-2 text-sm text-red-300">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {errors[k]}
      </p>
    ) : null;

  const border = (k: keyof DiscoveryData) =>
    errors[k] ? "border-red-400/70" : "border-line-strong focus:border-lime focus:shadow-[0_0_0_4px_rgb(213_250_114/0.1)]";

  const input = (k: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, optional = false) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="mb-2 block text-sm text-soft/80">
        {label}
        {optional ? <span className="ml-2 text-xs text-graphite">opcional</span> : null}
      </label>
      <input
        id={`${uid}-${k}`}
        name={k}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
        value={d[k]}
        maxLength={k === "whatsapp" ? 16 : limits[k]}
        onChange={(e) => set(k, e.target.value)}
        className={`${inputCls} ${border(k)}`}
        {...props}
      />
      {fieldErr(k)}
    </div>
  );

  const wa = whatsappHref();

  /* Confirmação */
  if (status === "success") {
    const followUp = whatsappSummary(d);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
        className="flex min-h-[420px] flex-col items-start justify-center"
        role="status"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-carbon"
        >
          <Check className="h-6 w-6" strokeWidth={2.5} aria-hidden />
        </motion.span>
        <h3
          ref={doneRef}
          tabIndex={-1}
          className="mt-8 max-w-[22ch] scroll-mt-28 text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.03em] focus:outline-none"
        >
          Obrigado por compartilhar seu projeto com a Modus.
        </h3>
        <p className="mt-4 max-w-[46ch] leading-relaxed text-soft/70">
          Recebemos suas informações e entraremos em contato para entender melhor sua necessidade.
        </p>
        {followUp ? (
          <a
            href={followUp}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-soft transition-colors hover:border-lime hover:text-lime"
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> Quer agilizar? Chame no WhatsApp
          </a>
        ) : null}
      </motion.div>
    );
  }

  /* Formulário de uma etapa */
  return (
    <form noValidate onSubmit={onSubmit} aria-label="Project Discovery" className="relative">
      <fieldset>
        <legend className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium leading-tight tracking-[-0.03em]">
          O que sua empresa procura?
        </legend>
        <div
          role="radiogroup"
          id={`${uid}-interest`}
          tabIndex={-1}
          aria-describedby={errors.interest ? `${uid}-interest-err` : undefined}
          className="mt-5 flex flex-wrap gap-2"
        >
          {interestOptions.map((o) => {
            const on = d.interest === o.value;
            return (
              <label
                key={o.value}
                className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-[border-color,background-color,color,transform] duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-lime active:scale-[0.97] ${
                  on ? "border-lime bg-lime text-carbon" : "border-line-strong text-soft/85 hover:border-soft/40"
                }`}
              >
                <input
                  type="radio"
                  name="interest"
                  value={o.value}
                  checked={on}
                  onChange={() => set("interest", o.value)}
                  className="sr-only"
                />
                {on ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : null}
                {o.label}
              </label>
            );
          })}
        </div>
        {fieldErr("interest")}
      </fieldset>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {input("contactName", "Seu nome", { autoComplete: "name", placeholder: "Como podemos te chamar?" })}
        {input("whatsapp", "WhatsApp", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "(81) 90000-0000" })}
        {input("companyName", "Empresa", { autoComplete: "organization", placeholder: "Nome da empresa" })}
        {input("email", "E-mail", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "voce@empresa.com.br" }, true)}
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-details`} className="mb-2 block text-sm text-soft/80">
          Conte em uma frase o que precisa <span className="ml-2 text-xs text-graphite">opcional</span>
        </label>
        <textarea
          id={`${uid}-details`}
          name="details"
          rows={3}
          value={d.details}
          maxLength={limits.details}
          onChange={(e) => set("details", e.target.value)}
          placeholder="Ex.: quero um site novo e automatizar o atendimento pelo WhatsApp."
          className={`${inputCls} ${border("details")} resize-none`}
        />
        {fieldErr("details")}
      </div>

      {/* honeypot */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label>
          Confirme o site
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <div aria-live="polite">
        {status === "error" ? (
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-red-400/40 p-4 text-sm text-soft">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden />
            Não foi possível enviar agora e seus dados não foram registrados. Tente de novo em instantes.
          </p>
        ) : null}
        {status === "rate-limited" ? (
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-line-strong p-4 text-sm text-soft/80">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-graphite" aria-hidden />
            Recebemos muitas tentativas seguidas. Aguarde alguns minutos e tente de novo.
          </p>
        ) : null}
        {status === "not-configured" ? (
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-line-strong p-4 text-sm text-soft/80">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-graphite" aria-hidden />
            <span>
              O envio ainda não está ativo neste ambiente, então seus dados não foram enviados.
              {wa ? (
                <>
                  {" "}
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="text-lime underline-offset-4 hover:underline">
                    Fale com a Modus pelo WhatsApp
                  </a>
                  .
                </>
              ) : null}
            </span>
          </p>
        ) : null}
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[44ch] text-xs leading-relaxed text-graphite">
          Ao enviar, você concorda que a Modus use estes dados só para responder ao seu pedido, conforme a{" "}
          <Link href="/privacidade" target="_blank" className="text-soft/80 underline underline-offset-4 hover:text-lime">
            Política de Privacidade
          </Link>
          . Sem mensagens de marketing.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-lime px-7 py-3.5 font-medium text-carbon transition-[background-color,box-shadow,transform] duration-300 hover:bg-soft hover:shadow-[0_0_0_6px_rgb(213_250_114/0.12)] active:scale-[0.98] disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Enviando...
            </>
          ) : (
            <>
              Enviar pedido <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
