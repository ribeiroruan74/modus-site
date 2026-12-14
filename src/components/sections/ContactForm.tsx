"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { products } from "@/content/home";

type Fields = {
  nome: string;
  email: string;
  empresa: string;
  telefone: string;
  interesse: string;
  mensagem: string;
  website: string; // honeypot anti-spam
};

type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "success" | "error" | "not-configured";

const initial: Fields = { nome: "", email: "", empresa: "", telefone: "", interesse: "", mensagem: "", website: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.nome.trim().length < 2) e.nome = "Informe seu nome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Informe um e-mail válido.";
  if (f.empresa.trim().length < 2) e.empresa = "Informe o nome da empresa.";
  const digits = f.telefone.replace(/\D/g, "");
  if (f.telefone && (digits.length < 10 || digits.length > 13)) e.telefone = "Informe um telefone com DDD.";
  if (!f.interesse) e.interesse = "Selecione uma opção.";
  if (f.mensagem.trim().length < 10) e.mensagem = "Conte um pouco mais (mínimo de 10 caracteres).";
  return e;
}

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const fieldCls =
  "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-soft placeholder:text-soft/25 transition-colors duration-300 focus:outline-none focus:ring-0";

export function ContactForm() {
  const uid = useId();
  const [f, setF] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof Fields, v: string) => {
    const next = { ...f, [k]: k === "telefone" ? maskPhone(v) : v };
    setF(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(f));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    setTouched({ nome: true, email: true, empresa: true, telefone: true, interesse: true, mensagem: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (f.website) return; // bot

    // Sem integração configurada: não simulamos envio.
    if (!siteConfig.formEndpoint) {
      setStatus("not-configured");
      return;
    }

    setStatus("sending");
    try {
      const { website: _hp, ...payload } = f;
      void _hp;
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, origem: "site-modus" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setF(initial);
      setTouched({});
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);
  const line = (k: keyof Fields) =>
    err(k) ? "border-red-400/70" : "border-line-strong focus:border-lime";

  const label = (k: keyof Fields, children: string, optional?: boolean) => (
    <label htmlFor={`${uid}-${k}`} className="block text-xs uppercase tracking-[0.14em] text-graphite">
      {children}
      {optional ? <span className="ml-2 normal-case tracking-normal text-graphite/70">(opcional)</span> : null}
    </label>
  );

  const errorMsg = (k: keyof Fields) =>
    err(k) ? (
      <p id={`${uid}-${k}-err`} className="mt-2 text-sm text-red-300" role="alert">
        {err(k)}
      </p>
    ) : null;

  const aria = (k: keyof Fields) => ({
    id: `${uid}-${k}`,
    name: k,
    "aria-invalid": Boolean(err(k)),
    "aria-describedby": err(k) ? `${uid}-${k}-err` : undefined,
    onBlur: () => blur(k),
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-1 gap-8 sm:grid-cols-2" aria-label="Falar com a Modus">
      <div>
        {label("nome", "Nome")}
        <input {...aria("nome")} autoComplete="name" value={f.nome} onChange={(e) => set("nome", e.target.value)} className={`${fieldCls} ${line("nome")}`} placeholder="Seu nome" />
        {errorMsg("nome")}
      </div>
      <div>
        {label("email", "E-mail")}
        <input {...aria("email")} type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={`${fieldCls} ${line("email")}`} placeholder="voce@empresa.com.br" />
        {errorMsg("email")}
      </div>
      <div>
        {label("empresa", "Empresa")}
        <input {...aria("empresa")} autoComplete="organization" value={f.empresa} onChange={(e) => set("empresa", e.target.value)} className={`${fieldCls} ${line("empresa")}`} placeholder="Nome da empresa" />
        {errorMsg("empresa")}
      </div>
      <div>
        {label("telefone", "WhatsApp", true)}
        <input {...aria("telefone")} type="tel" inputMode="tel" autoComplete="tel" value={f.telefone} onChange={(e) => set("telefone", e.target.value)} className={`${fieldCls} ${line("telefone")}`} placeholder="(00) 00000-0000" />
        {errorMsg("telefone")}
      </div>
      <div className="sm:col-span-2">
        {label("interesse", "Interesse")}
        <select {...aria("interesse")} value={f.interesse} onChange={(e) => set("interesse", e.target.value)} className={`${fieldCls} ${line("interesse")} cursor-pointer appearance-none bg-[length:12px] bg-[right_center] bg-no-repeat ${f.interesse ? "" : "text-soft/25"}`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23777C78' stroke-width='1.5'/%3E%3C/svg%3E\")" }}>
          <option value="" disabled className="bg-carbon text-graphite">
            Selecione uma solução
          </option>
          {products.map((p) => (
            <option key={p.key} value={p.name} className="bg-carbon text-soft">
              {p.name}: {p.headline}
            </option>
          ))}
          <option value="Ainda não sei" className="bg-carbon text-soft">
            Ainda não sei, quero conversar
          </option>
        </select>
        {errorMsg("interesse")}
      </div>
      <div className="sm:col-span-2">
        {label("mensagem", "Sobre o seu negócio")}
        <textarea {...aria("mensagem")} rows={4} value={f.mensagem} onChange={(e) => set("mensagem", e.target.value)} className={`${fieldCls} ${line("mensagem")} resize-none`} placeholder="O que sua empresa faz e o que você gostaria de melhorar?" />
        {errorMsg("mensagem")}
      </div>

      {/* honeypot */}
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
        </label>
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[40ch] text-xs leading-relaxed text-graphite">
          Usaremos seus dados apenas para responder a esta solicitação.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-lime px-8 font-medium text-carbon transition-[background-color,box-shadow] duration-300 hover:bg-soft hover:shadow-[0_0_0_6px_rgb(213_250_114/0.12)] disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {status === "sending" ? "Enviando..." : "Falar com a Modus"}
          {status !== "sending" ? (
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          ) : null}
        </button>
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {status === "success" ? (
          <p className="flex items-start gap-3 rounded-2xl border border-lime/40 p-4 text-sm text-soft">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden />
            Recebemos sua solicitação. Nossa equipe entrará em contato em breve.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="flex items-start gap-3 rounded-2xl border border-red-400/40 p-4 text-sm text-soft">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden />
            Não foi possível enviar agora. Tente novamente em instantes.
          </p>
        ) : null}
        {status === "not-configured" ? (
          <p className="flex items-start gap-3 rounded-2xl border border-line-strong p-4 text-sm text-soft/80">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-graphite" aria-hidden />
            Os dados estão corretos, mas o envio do formulário ainda não foi configurado, então sua mensagem não foi
            enviada.
            {whatsappHref() ? (
              <>
                {" "}
                <a href={whatsappHref() ?? undefined} target="_blank" rel="noopener noreferrer" className="text-lime underline-offset-4 hover:underline">
                  Fale com a Modus pelo WhatsApp
                </a>
                .
              </>
            ) : null}
            {siteConfig.contact.email ? ` Escreva para ${siteConfig.contact.email}.` : ""}
          </p>
        ) : null}
      </div>
    </form>
  );
}
