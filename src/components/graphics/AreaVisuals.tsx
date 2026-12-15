"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bell, Database, FileSpreadsheet, Globe2, MessageSquare, Sparkles, Workflow } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

function useLoop(length: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced || !inView) return;
    const t = setTimeout(() => setI((v) => (v + 1) % length), ms);
    return () => clearTimeout(t);
  }, [i, inView, reduced, length, ms]);
  return { ref, i: reduced ? length - 1 : i, reduced };
}

/* ------------------------------------------------------------------ */
/* Soluções digitais: interfaces reais, em vários tamanhos de tela      */
/* ------------------------------------------------------------------ */

export function DigitalVisual() {
  return (
    <div className="relative aspect-[5/4] w-full">
      {/* Tablet */}
      <motion.div
        className="absolute left-0 top-[6%] w-[70%] rounded-[1.6rem] border border-white/15 bg-[#0b0c0b] p-2 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-soft">
          <Image src="/cases/flat-do-mar/makia-piscina.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 70vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/85 via-carbon/20 to-transparent" />
          <div className="absolute inset-x-[7%] bottom-[8%]">
            <p className="text-[clamp(8px,1vw,11px)] uppercase tracking-[0.2em] text-soft/70">Guia do hóspede</p>
            <p className="font-display text-[clamp(14px,2.2vw,26px)] font-medium leading-tight tracking-[-0.03em] text-soft">Flat do Mar</p>
          </div>
        </div>
      </motion.div>
      {/* Celular */}
      <motion.div
        className="absolute bottom-0 right-[4%] w-[34%] rounded-[1.8rem] border border-white/15 bg-[#0b0c0b] p-[5px] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.9)]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease, delay: 0.15 }}
      >
        <div className="relative aspect-[600/1299] overflow-hidden rounded-[1.45rem] bg-soft">
          <Image src="/cases/flat-do-mar/guia-inicio.webp" alt="" fill sizes="(min-width: 1024px) 15vw, 34vw" className="object-cover object-top" />
          <span aria-hidden className="absolute left-1/2 top-1.5 h-[10px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </motion.div>
      {/* Etiquetas */}
      <span className="absolute right-[2%] top-[2%] rounded-full border border-line-strong bg-carbon/90 px-3 py-1.5 text-[11px] text-soft/80 backdrop-blur">
        Interface real · Flat do Mar
      </span>
      <span className="absolute bottom-[8%] left-[6%] flex items-center gap-2 rounded-full bg-lime px-3 py-1.5 text-[11px] font-medium text-carbon">
        <span className="h-1.5 w-1.5 rounded-full bg-carbon" /> Responsivo
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Inteligência artificial: conversa e dados identificados             */
/* ------------------------------------------------------------------ */

const aiScript = [
  { role: "user", text: "Oi! Quero organizar o atendimento da minha clínica. Recebemos muitas mensagens por dia." },
  { role: "ai", text: "Posso ajudar. Quantos atendimentos vocês fazem por semana e quais canais usam hoje?" },
  { role: "user", text: "Uns 120, pelo WhatsApp e pelo Instagram." },
] as const;

const aiFields = [
  { label: "Segmento", value: "Saúde · clínica", at: 1 },
  { label: "Necessidade", value: "Atendimento", at: 1 },
  { label: "Volume", value: "120 / semana", at: 3 },
  { label: "Canais", value: "WhatsApp, Instagram", at: 3 },
];

export function AiVisual() {
  const { ref, i } = useLoop(5, 2200);
  const shown = Math.min(i + 1, aiScript.length);
  const typing = aiScript[shown - 1].role === "user" && i < 4;

  return (
    <div ref={ref} aria-hidden className="grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-line-strong bg-carbon shadow-2xl shadow-black/50 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]">
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3 border-b border-line bg-carbon-2 px-4 py-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime text-carbon">
            <Sparkles size={14} />
          </span>
          <div className="leading-tight">
            <strong className="block font-display text-xs">Assistente de atendimento</strong>
            <span className="text-[10px] text-graphite">Exemplo ilustrativo</span>
          </div>
        </div>
        <div className="flex h-[250px] flex-col justify-end gap-2.5 overflow-hidden p-4">
          <AnimatePresence initial={false}>
            {aiScript.slice(0, shown).map((m) => (
              <motion.div
                key={m.text}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[88%] rounded-2xl px-3 py-2 text-[11.5px] leading-relaxed ${
                    m.role === "user" ? "rounded-br-sm bg-soft/[0.08] text-soft/90" : "rounded-bl-sm bg-lime text-carbon"
                  }`}
                >
                  {m.text}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
          {typing ? <span className="text-[10px] text-graphite">Analisando mensagem <span className="animate-pulse text-lime">•••</span></span> : null}
        </div>
      </div>
      <div className="border-t border-line bg-carbon-2 p-4 sm:border-l sm:border-t-0">
        <p className="eyebrow text-[10px] text-lime">Dados identificados</p>
        <ul className="mt-3 space-y-2">
          {aiFields.map((f) => {
            const on = i >= f.at;
            return (
              <li key={f.label} className={`rounded-xl border p-2.5 transition-colors duration-500 ${on ? "border-lime/50 bg-lime/[0.05]" : "border-line"}`}>
                <span className="block text-[9px] uppercase tracking-widest text-graphite">{f.label}</span>
                <strong className={`mt-0.5 block text-[11.5px] font-medium transition-colors duration-500 ${on ? "text-soft" : "text-graphite/50"}`}>
                  {on ? f.value : "Aguardando"}
                </strong>
              </li>
            );
          })}
        </ul>
        <p className={`mt-3 rounded-xl px-2.5 py-2 text-[11px] font-medium transition-colors duration-500 ${i >= 4 ? "bg-lime text-carbon" : "bg-soft/[0.05] text-graphite"}`}>
          {i >= 4 ? "Oportunidade qualificada" : "Qualificação em andamento"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Automação: sistemas conectados                                      */
/* ------------------------------------------------------------------ */

const sysNodes = [
  { id: "site", label: "Formulário do site", Icon: Globe2, x: 4, y: 12 },
  { id: "chat", label: "WhatsApp", Icon: MessageSquare, x: 4, y: 62 },
  { id: "crm", label: "CRM", Icon: Database, x: 70, y: 4 },
  { id: "sheet", label: "Planilha", Icon: FileSpreadsheet, x: 70, y: 40 },
  { id: "notify", label: "Notificação", Icon: Bell, x: 70, y: 76 },
];

export function AutomationVisual() {
  const { ref, i } = useLoop(4, 1400);
  const hub = { x: 50, y: 50 };
  const W = 26;
  const H = 18;
  const activeOut = ["crm", "sheet", "notify"].slice(0, Math.max(0, i));

  return (
    <div ref={ref} aria-hidden className="relative w-full overflow-hidden rounded-2xl border border-line-strong bg-carbon bg-[radial-gradient(circle,#777c7830_1px,transparent_1px)] bg-[length:16px_16px] shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between border-b border-line bg-carbon-2 px-4 py-3">
        <span className="flex items-center gap-2 font-display text-xs">
          <Workflow className="h-4 w-4 text-lime" /> Fluxo de novo contato
        </span>
        <span className={`rounded-full px-2.5 py-1 text-[10px] transition-colors duration-500 ${i >= 3 ? "bg-lime text-carbon" : "border border-line text-soft/70"}`}>
          {i >= 3 ? "Concluído" : "Executando"}
        </span>
      </div>
      <div className="relative aspect-[10/7]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {sysNodes.map((n) => {
            const isIn = n.x < 50;
            const x1 = isIn ? n.x + W : hub.x + 9;
            const y1 = isIn ? n.y + H / 2 : hub.y;
            const x2 = isIn ? hub.x - 9 : n.x;
            const y2 = isIn ? hub.y : n.y + H / 2;
            const lit = isIn ? true : activeOut.includes(n.id);
            return (
              <g key={n.id}>
                <path
                  d={`M ${x1} ${y1} C ${x1 + 8} ${y1}, ${x2 - 8} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={lit ? "#d5fa72" : "#777c7866"}
                  strokeWidth={lit ? 1.4 : 1}
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: "stroke 0.5s" }}
                />
                {lit ? (
                  <path
                    d={`M ${x1} ${y1} C ${x1 + 8} ${y1}, ${x2 - 8} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke="#f5f5f0"
                    strokeWidth={2.2}
                    vectorEffect="non-scaling-stroke"
                    className="animate-flow-dash"
                  />
                ) : null}
              </g>
            );
          })}
        </svg>
        {/* Hub */}
        <div className="absolute left-1/2 top-1/2 flex h-[26%] w-[18%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl bg-lime text-carbon shadow-[0_20px_60px_-20px_rgb(213_250_114/0.6)]">
          <Workflow className="h-[30%] w-[30%]" />
          <span className="mt-1 font-display text-[clamp(7px,0.9vw,11px)] font-medium">Automação</span>
        </div>
        {sysNodes.map((n) => {
          const isIn = n.x < 50;
          const on = isIn || activeOut.includes(n.id);
          return (
            <div
              key={n.id}
              className={`absolute flex items-center gap-[6%] rounded-xl border bg-carbon px-[2.5%] transition-colors duration-500 ${on ? "border-lime/60" : "border-line-strong"}`}
              style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${W}%`, height: `${H}%` }}
            >
              <n.Icon className={`h-[1.1em] w-[1.1em] shrink-0 text-[clamp(10px,1.3vw,15px)] ${on ? "text-lime" : "text-graphite"}`} />
              <span className="truncate text-[clamp(8px,1vw,12px)] leading-tight text-soft/85">{n.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
