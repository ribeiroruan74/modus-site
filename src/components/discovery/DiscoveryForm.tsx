"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Loader2, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";
import {
  challengeOptions,
  emptyDiscovery,
  errorsForStep,
  interestOptions,
  labelOf,
  limits,
  maskPhone,
  sizeOptions,
  stepFields,
  type DiscoveryData,
  type DiscoveryErrors,
} from "@/lib/discovery";

const ease = [0.16, 1, 0.3, 1] as const;

const stepMeta = [
  { label: "Interesse", question: "O que sua empresa procura?" },
  { label: "Desafio", question: "Qual é o principal desafio que deseja resolver?" },
  { label: "Empresa", question: "Conte sobre a sua empresa." },
  { label: "Contato", question: "Como podemos falar com você?" },
  { label: "Detalhes", question: "Quer explicar um pouco mais sobre o projeto?" },
];

type Status = "idle" | "sending" | "success" | "error" | "not-configured" | "rate-limited";

const inputCls =
  "w-full rounded-2xl border bg-carbon/60 px-4 py-3.5 text-base text-soft placeholder:text-soft/30 transition-[border-color,box-shadow] duration-300 focus:outline-none focus:ring-0";

function OptionCard({
  name,
  value,
  checked,
  onChange,
  children,
  index,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  children: ReactNode;
  index: number;
}) {
  return (
    <label
      className={`group relative flex min-h-14 cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3.5 transition-[border-color,background-color,transform] duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-lime active:scale-[0.99] ${
        checked ? "border-lime bg-lime/[0.07]" : "border-line-strong hover:border-soft/40 hover:bg-soft/[0.03]"
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
      <span className="font-mono text-[11px] text-graphite">{String(index + 1).padStart(2, "0")}</span>
      <span className="flex-1 text-[0.95rem] leading-snug text-soft">{children}</span>
      <span
        aria-hidden
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
          checked ? "border-lime bg-lime text-carbon" : "border-line-strong text-transparent"
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    </label>
  );
}

export function DiscoveryForm() {
  const uid = useId();
  const reduced = useReducedMotion();
  const [d, setD] = useState<DiscoveryData>(emptyDiscovery);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<DiscoveryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const total = stepMeta.length;

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = headingRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    // Mantém a etapa atual (ou a confirmação) visível, principalmente no celular.
    const top = el.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) {
      el.scrollIntoView({ block: status === "success" ? "center" : "start", behavior: reduced ? "auto" : "smooth" });
    }
  }, [step, status, reduced]);

  const set = <K extends keyof DiscoveryData>(k: K, v: DiscoveryData[K]) => {
    const next = { ...d, [k]: k === "whatsapp" ? maskPhone(String(v)) : v };
    setD(next);
    if (errors[k]) setErrors(errorsForStep(next, step));
  };

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setErrors({});
    setStep(to);
  };

  const next = () => {
    const e = errorsForStep(d, step);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = stepFields[step].find((k) => e[k]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    go(step + 1);
  };

  async function submit() {
    const e = errorsForStep(d, step);
    setErrors(e);
    if (Object.keys(e).length) return;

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
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503 || body.error === "not_configured") setStatus("not-configured");
      else if (res.status === 429) setStatus("rate-limited");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    if (step < total - 1) next();
    else void submit();
  }

  const fieldErr = (k: keyof DiscoveryData) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} role="alert" className="mt-2 flex items-center gap-2 text-sm text-red-300">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {errors[k]}
      </p>
    ) : null;

  const a11y = (k: keyof DiscoveryData) => ({
    id: `${uid}-${k}`,
    name: k,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  const border = (k: keyof DiscoveryData) =>
    errors[k] ? "border-red-400/70" : "border-line-strong focus:border-lime focus:shadow-[0_0_0_4px_rgb(213_250_114/0.1)]";

  const textField = (
    k: "companyName" | "segment" | "contactName" | "email" | "whatsapp" | "website",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    optional = false,
  ) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="mb-2 block text-sm text-soft/80">
        {label}
        {optional ? <span className="ml-2 text-xs text-graphite">opcional</span> : null}
      </label>
      <input
        {...a11y(k)}
        {...props}
        value={d[k]}
        maxLength={k in limits ? limits[k as keyof typeof limits] : undefined}
        onChange={(e) => set(k, e.target.value)}
        className={`${inputCls} ${border(k)}`}
      />
      {fieldErr(k)}
    </div>
  );

  const wa = whatsappHref();
  const variants = {
    enter: (dr: number) => ({ opacity: 0, x: reduced ? 0 : dr * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (dr: number) => ({ opacity: 0, x: reduced ? 0 : dr * -40 }),
  };

  /* ---------------------------------------------------------------- */
  /* Concluído                                                         */
  /* ---------------------------------------------------------------- */
  if (status === "success") {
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
        <h3 ref={headingRef} tabIndex={-1} className="mt-8 scroll-mt-28 max-w-[22ch] text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.03em] focus:outline-none">
          Obrigado por compartilhar seu projeto com a Modus.
        </h3>
        <p className="mt-4 max-w-[46ch] leading-relaxed text-soft/70">
          Recebemos suas informações e entraremos em contato para entender melhor sua necessidade.
        </p>
        {wa ? (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm text-soft/70 transition-colors hover:text-lime"
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> Prefere adiantar a conversa? Fale pelo WhatsApp
          </a>
        ) : null}
      </motion.div>
    );
  }

  /* ---------------------------------------------------------------- */
  /* Etapas                                                            */
  /* ---------------------------------------------------------------- */
  return (
    <form noValidate onSubmit={onSubmit} aria-label="Project Discovery" className="flex min-h-[520px] flex-col">
      {/* Progresso */}
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-graphite">
            Etapa <span className="text-soft">{String(step + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </span>
          <span className="eyebrow text-[11px]">{stepMeta[step].label}</span>
        </div>
        <ol className="mt-3 grid grid-cols-5 gap-1.5" aria-label="Progresso do formulário">
          {stepMeta.map((s, i) => (
            <li key={s.label} className="relative h-1 overflow-hidden rounded-full bg-line-strong">
              <motion.span
                className="absolute inset-0 origin-left rounded-full bg-lime"
                initial={false}
                animate={{ scaleX: i < step ? 1 : i === step ? 0.5 : 0 }}
                transition={{ duration: 0.6, ease }}
              />
              <span className="sr-only">
                {s.label}: {i < step ? "concluída" : i === step ? "atual" : "pendente"}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-9 flex-1">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.fieldset
            key={step}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease }}
            className="min-w-0"
          >
            <legend className="contents">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="scroll-mt-40 text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.03em] focus:outline-none"
              >
                {stepMeta[step].question}
              </h3>
            </legend>

            {step === 0 ? (
              <div className="mt-7">
                <div role="radiogroup" aria-describedby={errors.interest ? `${uid}-interest-err` : undefined} id={`${uid}-interest`} tabIndex={-1} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {interestOptions.map((o, i) => (
                    <OptionCard key={o.value} name="interest" value={o.value} index={i} checked={d.interest === o.value} onChange={(v) => set("interest", v as DiscoveryData["interest"])}>
                      {o.label}
                    </OptionCard>
                  ))}
                </div>
                {fieldErr("interest")}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="mt-7">
                <div role="radiogroup" id={`${uid}-challenge`} tabIndex={-1} aria-describedby={errors.challenge ? `${uid}-challenge-err` : undefined} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {challengeOptions.map((o, i) => (
                    <OptionCard key={o.value} name="challenge" value={o.value} index={i} checked={d.challenge === o.value} onChange={(v) => set("challenge", v as DiscoveryData["challenge"])}>
                      {o.label}
                    </OptionCard>
                  ))}
                </div>
                {fieldErr("challenge")}
                <AnimatePresence initial={false}>
                  {d.challenge === "other" ? (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <label htmlFor={`${uid}-challengeOther`} className="mb-2 mt-5 block text-sm text-soft/80">
                        Qual é o desafio?
                      </label>
                      <input
                        {...a11y("challengeOther")}
                        value={d.challengeOther}
                        maxLength={limits.challengeOther}
                        onChange={(e) => set("challengeOther", e.target.value)}
                        placeholder="Descreva em poucas palavras"
                        className={`${inputCls} ${border("challengeOther")}`}
                      />
                      {fieldErr("challengeOther")}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="mt-7 grid grid-cols-1 gap-5">
                {textField("companyName", "Nome da empresa", { autoComplete: "organization", placeholder: "Ex.: Ateliê Norte" })}
                {textField("segment", "Segmento", { placeholder: "Ex.: clínica, varejo, hotelaria" }, true)}
                <div>
                  <p id={`${uid}-size-label`} className="mb-2 text-sm text-soft/80">
                    Porte da empresa
                  </p>
                  <div role="radiogroup" aria-labelledby={`${uid}-size-label`} id={`${uid}-companySize`} tabIndex={-1} className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {sizeOptions.map((o, i) => (
                      <OptionCard key={o.value} name="companySize" value={o.value} index={i} checked={d.companySize === o.value} onChange={(v) => set("companySize", v as DiscoveryData["companySize"])}>
                        {o.label}
                      </OptionCard>
                    ))}
                  </div>
                  {fieldErr("companySize")}
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {textField("contactName", "Nome do responsável", { autoComplete: "name", placeholder: "Seu nome" })}
                {textField("email", "E-mail profissional", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "voce@empresa.com.br" })}
                {textField("whatsapp", "WhatsApp comercial", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "(00) 00000-0000" }, true)}
                {textField("website", "Site da empresa", { inputMode: "url", autoComplete: "url", placeholder: "suaempresa.com.br" }, true)}
              </div>
            ) : null}

            {step === 4 ? (
              <div className="mt-7 space-y-6">
                <div>
                  <label htmlFor={`${uid}-details`} className="mb-2 block text-sm text-soft/80">
                    Detalhes do projeto <span className="ml-2 text-xs text-graphite">opcional</span>
                  </label>
                  <textarea
                    {...a11y("details")}
                    rows={4}
                    value={d.details}
                    maxLength={limits.details}
                    onChange={(e) => set("details", e.target.value)}
                    placeholder="Contexto, ferramentas que já usa, prazos ou qualquer coisa que ajude a entender a necessidade."
                    className={`${inputCls} ${border("details")} resize-none`}
                  />
                  {fieldErr("details")}
                </div>

                <dl className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-2xl border border-line p-4 text-sm sm:grid-cols-2">
                  {[
                    ["Interesse", labelOf.interest(d.interest)],
                    ["Desafio", d.challenge === "other" ? d.challengeOther : labelOf.challenge(d.challenge)],
                    ["Empresa", `${d.companyName}${d.companySize ? ` · ${labelOf.size(d.companySize)}` : ""}`],
                    ["Contato", d.email],
                  ].map(([k, v]) => (
                    <div key={k} className="flex min-w-0 gap-3">
                      <dt className="shrink-0 text-graphite">{k}</dt>
                      <dd className="truncate text-soft/85">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-soft/75">
                    <input
                      {...a11y("consent")}
                      type="checkbox"
                      checked={d.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-lime ${
                        d.consent ? "border-lime bg-lime text-carbon" : errors.consent ? "border-red-400/70" : "border-line-strong"
                      }`}
                    >
                      {d.consent ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
                    </span>
                    <span>
                      Concordo que a MODUS SOLUTIONS use estes dados para responder a esta solicitação e entrar em contato
                      sobre o meu projeto, conforme a{" "}
                      <Link href="/privacidade" target="_blank" className="text-soft underline underline-offset-4 hover:text-lime">
                        Política de Privacidade
                      </Link>
                      . Não enviamos mensagens de marketing.
                    </span>
                  </label>
                  {fieldErr("consent")}
                </div>
              </div>
            ) : null}
          </motion.fieldset>
        </AnimatePresence>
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
            Não foi possível enviar agora e seus dados não foram registrados. Tente novamente em instantes.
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
              O envio do formulário ainda não está ativo neste ambiente, então seus dados não foram enviados.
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

      {/* Navegação */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm text-soft/70 transition-colors hover:text-soft"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar
          </button>
        ) : (
          <span className="text-xs text-graphite">Leva cerca de 2 minutos.</span>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-lime px-6 font-medium text-carbon transition-[background-color,box-shadow,transform] duration-300 hover:bg-soft hover:shadow-[0_0_0_6px_rgb(213_250_114/0.12)] active:scale-[0.98] disabled:opacity-70 sm:px-7"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Enviando...
            </>
          ) : step < total - 1 ? (
            <>
              Continuar <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </>
          ) : (
            <>
              Enviar projeto <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
