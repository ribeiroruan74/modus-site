"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { emptyLead, interpret, type Lead } from "@/lib/demo";

/**
 * Prévia animada da demonstração Modus.AI.
 * As respostas e a leitura do contato vêm da mesma função `interpret()` usada
 * em /demos/modus-ai: a prévia apenas reproduz uma conversa de exemplo.
 */

type Msg = { role: "assistant" | "visitor"; text: string };
type Frame = { messages: Msg[]; lead: Lead; intent: string; typing: boolean };

const greeting: Msg = { role: "assistant", text: "Olá! Sou a demonstração da Modus.AI. Como posso ajudar?" };
const script = [
  "Recebo muitos leads e quero aumentar as vendas",
  "Me chamo Marina Costa e minha empresa é Ateliê Norte",
  "Meu e-mail é marina@atelienorte.com.br e recebemos 80 contatos por semana",
];

/** Linha do tempo calculada com a lógica real da demo. */
function buildFrames(): Frame[] {
  const frames: Frame[] = [{ messages: [greeting], lead: emptyLead, intent: "Explorando", typing: false }];
  let lead = emptyLead;
  let intent = "Explorando";
  let messages: Msg[] = [greeting];
  for (const text of script) {
    messages = [...messages, { role: "visitor", text }];
    frames.push({ messages, lead, intent, typing: true });
    const r = interpret(text, lead);
    lead = r.lead;
    intent = r.intent;
    messages = [...messages, { role: "assistant", text: r.reply }];
    frames.push({ messages, lead, intent, typing: false });
  }
  return frames;
}

const frames = buildFrames();
const durations = [1400, 1100, 2600, 1100, 2600, 1100, 5200];

const fields: { key: keyof Lead; label: string }[] = [
  { key: "name", label: "Nome" },
  { key: "company", label: "Empresa" },
  { key: "email", label: "E-mail" },
  { key: "interest", label: "Interesse" },
  { key: "volume", label: "Volume" },
];

export function AiPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const shown = reduced ? frames.length - 1 : step;
  const frame = frames[shown];

  useEffect(() => {
    if (reduced || !inView) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % frames.length), durations[step] ?? 1500);
    return () => clearTimeout(t);
  }, [step, inView, reduced]);

  const visible = frame.messages.slice(-4);

  return (
    <div
      ref={ref}
      aria-hidden
      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line-strong bg-carbon text-left shadow-2xl shadow-black/50 sm:grid-cols-[minmax(0,1fr)_200px]"
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3 border-b border-line bg-carbon-2 px-4 py-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-lime text-carbon">
            <Sparkles size={14} />
          </span>
          <div className="leading-tight">
            <strong className="block font-display text-xs">Atendimento Modus.AI</strong>
            <span className="text-[10px] text-graphite">Ambiente de demonstração</span>
          </div>
        </div>
        <div className="flex h-[300px] flex-col justify-end gap-3 overflow-hidden p-4">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((m) => (
              <motion.div
                layout
                key={`${m.role}-${m.text}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`flex ${m.role === "visitor" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 text-[11px] leading-relaxed ${
                    m.role === "visitor" ? "bg-lime text-carbon" : "border border-line bg-carbon-2 text-soft/90"
                  }`}
                >
                  <span className="mb-0.5 block text-[8px] font-bold uppercase tracking-widest opacity-55">
                    {m.role === "visitor" ? "Você" : "Modus.AI"}
                  </span>
                  {m.text}
                </div>
              </motion.div>
            ))}
            {frame.typing ? (
              <motion.div
                key="typing"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex w-fit items-center gap-2 border border-line bg-carbon-2 px-3 py-2 text-[10px] text-graphite"
              >
                Modus.AI está digitando <span className="animate-pulse text-lime">•••</span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
      <div className="border-t border-line bg-carbon-2 p-4 sm:border-l sm:border-t-0">
        <p className="eyebrow text-[10px] text-lime">Inteligência / ao vivo</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-1">
          <div className="border border-line p-2">
            <span className="block text-[9px] text-graphite">Intenção</span>
            <strong className="mt-1 block text-[11px]">{frame.intent}</strong>
          </div>
          <div className="border border-line p-2">
            <span className="block text-[9px] text-graphite">Qualificação</span>
            <strong className={`mt-1 block text-[11px] ${frame.lead.qualified ? "text-lime" : ""}`}>
              {frame.lead.qualified ? "Qualificado" : "Em andamento"}
            </strong>
          </div>
        </div>
        <dl className="mt-3 divide-y divide-line border-y border-line">
          {fields.map(({ key, label }) => {
            const v = frame.lead[key];
            return (
              <div key={key} className="flex justify-between gap-2 py-1.5 text-[10px]">
                <dt className="text-graphite">{label}</dt>
                <dd className={`truncate text-right transition-colors duration-500 ${v ? "text-soft" : "text-graphite/60"}`}>
                  {typeof v === "string" && v ? v : "Aguardando"}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
