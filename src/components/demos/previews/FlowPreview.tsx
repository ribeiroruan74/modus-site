"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Workflow } from "lucide-react";
import { sampleLead } from "@/lib/demo";

/**
 * Prévia animada da demonstração Modus.Flow: mesmas etapas e caminho do fluxo
 * "Lead to Sale" de /demos/modus-flow, executadas em loop.
 */

type Status = "aguardando" | "executando" | "concluído";
type N = { id: string; title: string; x: number; y: number };

const nodes: N[] = [
  { id: "receive", title: "Recebimento de lead", x: 1, y: 38 },
  { id: "analysis", title: "Análise por IA", x: 21, y: 38 },
  { id: "decision", title: "Decisão de qualificação", x: 41, y: 38 },
  { id: "crm", title: "Registro no CRM", x: 61, y: 8 },
  { id: "notify", title: "Notificação do vendedor", x: 81, y: 8 },
  { id: "nurture", title: "Nutrição de leads", x: 61, y: 68 },
];
const edges: [string, string][] = [
  ["receive", "analysis"],
  ["analysis", "decision"],
  ["decision", "crm"],
  ["crm", "notify"],
  ["decision", "nurture"],
];
const path = ["receive", "analysis", "decision", "crm", "notify"];
const W = 18; // largura do nó em %
const H = 24; // altura do nó em %
const labels: Record<Status, string> = { aguardando: "Aguardando", executando: "Executando", concluído: "Concluído" };

function statusAt(step: number, id: string): Status {
  const i = path.indexOf(id);
  if (i === -1) return "aguardando";
  const current = Math.floor(step / 2);
  if (i < current) return "concluído";
  if (i === current) return step % 2 === 0 ? "executando" : "concluído";
  return "aguardando";
}

export function FlowPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const total = path.length * 2 + 1; // passos + estado final
  const [step, setStep] = useState(0);
  const s = reduced ? total - 1 : step;

  useEffect(() => {
    if (reduced || !inView) return;
    const t = setTimeout(() => setStep((v) => (v + 1) % total), step >= total - 1 ? 4200 : 650);
    return () => clearTimeout(t);
  }, [step, inView, reduced, total]);

  const logs: string[] = [];
  for (let k = 0; k <= Math.min(s, total - 1); k++) {
    const id = path[Math.floor(k / 2)];
    const title = nodes.find((n) => n.id === id)?.title;
    if (!title) continue;
    logs.push(k % 2 === 0 ? `Iniciando: ${title}` : `Concluído: ${title}`);
  }
  if (s >= total - 1) logs.push("Execução finalizada: Vendedor notificado");
  const tail = logs.slice(-3);
  const status = (id: string) => (s >= total - 1 ? (path.includes(id) ? "concluído" : "aguardando") : statusAt(s, id));
  const pos = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <div ref={ref} aria-hidden className="overflow-hidden rounded-2xl border border-line-strong bg-carbon text-left shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-carbon-2 px-4 py-3">
        <div className="flex items-center gap-3">
          <Workflow className="text-lime" size={16} />
          <div className="leading-tight">
            <strong className="block font-display text-xs">Lead to Sale</strong>
            <span className="text-[10px] text-graphite">Modus.AI → Modus.Flow</span>
          </div>
        </div>
        <span className="rounded-full border border-line px-2.5 py-1 text-[10px] text-soft/70">
          {sampleLead.company} · {sampleLead.qualified ? "qualificado" : "pendente"}
        </span>
      </div>

      {/* Canvas (tablet e desktop) */}
      <div className="relative hidden aspect-[1000/430] bg-[radial-gradient(circle,#777c7830_1px,transparent_1px)] bg-[length:16px_16px] sm:block">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {edges.map(([a, b]) => {
            const f = pos(a);
            const t = pos(b);
            const x1 = f.x + W;
            const y1 = f.y + H / 2;
            const x2 = t.x;
            const y2 = t.y + H / 2;
            const lit = status(a) === "concluído" && path.includes(b);
            return (
              <path
                key={a + b}
                d={`M ${x1} ${y1} C ${x1 + 2} ${y1}, ${x2 - 2} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={lit ? "#d5fa72" : "#777c7880"}
                strokeWidth={lit ? 1.6 : 1}
                vectorEffect="non-scaling-stroke"
                strokeDasharray={status(b) === "executando" ? "5 4" : undefined}
                className={status(b) === "executando" ? "animate-flow-dash" : undefined}
                style={{ transition: "stroke 0.4s" }}
              />
            );
          })}
        </svg>
        {nodes.map((n, i) => {
          const st = status(n.id);
          return (
            <motion.div
              key={n.id}
              className={`absolute flex flex-col justify-between border bg-carbon p-[1.1%] ${
                st === "executando" ? "border-lime" : "border-line-strong"
              }`}
              style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${W}%`, height: `${H}%` }}
              animate={{ scale: st === "executando" ? 1.05 : 1 }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-[clamp(6px,0.75vw,9px)] uppercase tracking-widest text-graphite">0{i + 1}</span>
              <strong className="font-display text-[clamp(7px,0.95vw,11.5px)] leading-tight">{n.title}</strong>
              <span
                className={`flex items-center gap-1 text-[clamp(6px,0.8vw,10px)] ${
                  st === "concluído" ? "text-lime" : st === "executando" ? "text-soft" : "text-graphite"
                }`}
              >
                {st === "concluído" ? <Check className="h-[1em] w-[1em]" /> : null}
                {labels[st]}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Lista vertical (celular) */}
      <ol className="space-y-2 p-4 sm:hidden">
        {path.map((id, i) => {
          const st = status(id);
          return (
            <li
              key={id}
              className={`flex items-center justify-between border px-3 py-2.5 text-xs transition-colors duration-300 ${
                st === "executando" ? "border-lime" : "border-line"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-graphite">0{i + 1}</span>
                {pos(id).title}
              </span>
              <span className={st === "concluído" ? "text-lime" : st === "executando" ? "text-soft" : "text-graphite"}>
                {labels[st]}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="h-[100px] overflow-hidden border-t border-line px-4 py-3 font-mono text-[10px] leading-6 text-soft/70 sm:text-[11px]">
        {tail.length ? (
          tail.map((l, i) => (
            <p key={`${l}-${i}`} className={i === tail.length - 1 ? "text-soft" : undefined}>
              <span className="text-graphite">›</span> {l}
            </p>
          ))
        ) : (
          <p className="text-graphite">› Aguardando execução</p>
        )}
      </div>
    </div>
  );
}
