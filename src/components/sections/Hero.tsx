"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Cpu, Users, Workflow, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SplitWords } from "@/components/ui/SplitWords";
import { MascotLive } from "@/components/brand/MascotLive";
import { areas } from "@/content/home";

const ease = [0.16, 1, 0.3, 1] as const;

const capabilities = areas.flatMap((a) => a.services);

/** Nós da composição: pessoas, processos e tecnologia conectados à Modus. */
type Node = { label: string; sub: string; Icon: LucideIcon; x: number; y: number; cls: string; delay: number };
const nodes: Node[] = [
  { label: "Pessoas", sub: "clientes e equipes", Icon: Users, x: 12, y: 16, cls: "left-0 top-[6%]", delay: 0.9 },
  { label: "Processos", sub: "rotinas e operações", Icon: Workflow, x: 90, y: 46, cls: "right-0 top-[40%]", delay: 1.05 },
  { label: "Tecnologia", sub: "sistemas e dados", Icon: Cpu, x: 16, y: 86, cls: "bottom-[4%] left-[4%]", delay: 1.2 },
];

function ConnectionArt() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* Geometria de fundo */}
      <div aria-hidden className="absolute inset-0">
        <motion.div
          className="absolute left-[18%] top-[18%] h-[64%] w-[64%] rounded-[28%] border border-line-strong"
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: 1, rotate: 12 }}
          transition={{ duration: 1.6, ease, delay: 0.3 }}
        />
        <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-[4%] h-[92%] w-[92%] text-soft/15">
          <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 3" />
          <circle cx="100" cy="2" r="1.8" className="fill-lime" />
          <circle cx="2" cy="100" r="1.2" className="fill-soft/50" />
        </svg>
        <motion.span
          className="absolute bottom-[14%] right-[12%] h-[16%] w-[16%] rounded-tl-full bg-lime/90"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 1.3 }}
        />
        <span className="absolute right-[20%] top-[10%] h-2.5 w-2.5 rotate-45 border border-lime" />
        <span className="absolute bottom-[30%] left-[44%] h-1.5 w-1.5 rounded-full bg-soft/40" />
      </div>

      {/* Conexões */}
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
        {nodes.map((n, i) => {
          const d = `M ${n.x} ${n.y} Q ${(n.x + 50) / 2 + (i === 1 ? 0 : 6)} ${(n.y + 50) / 2 - (i === 1 ? 10 : 0)} 50 50`;
          return (
            <g key={n.label}>
              <motion.path
                d={d}
                fill="none"
                stroke="rgb(245 245 240 / 0.25)"
                strokeWidth="0.35"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease, delay: 0.6 + i * 0.15 }}
              />
              <path
                d={d}
                fill="none"
                stroke="var(--color-lime)"
                strokeWidth="0.8"
                pathLength={120}
                className="animate-flow-dash"
                style={{ animationDelay: `${i * -1.1}s` }}
              />
            </g>
          );
        })}
      </svg>

      {/* Núcleo Modus */}
      <motion.div
        className="absolute left-1/2 top-1/2 w-[42%] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.2 }}
      >
        <div className="relative aspect-square overflow-hidden rounded-[26%] bg-lime shadow-[0_40px_120px_-30px_rgb(213_250_114/0.5)]">
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full text-carbon/[0.08]">
            {[16, 28, 40].map((r) => (
              <circle key={r} cx="50" cy="52" r={r} fill="none" stroke="currentColor" strokeWidth="0.5" />
            ))}
          </svg>
          <div className="animate-float absolute inset-0 flex items-center justify-center">
            <MascotLive className="w-[62%] text-carbon" />
          </div>
        </div>
      </motion.div>

      {/* Nós */}
      {nodes.map(({ label, sub, Icon, cls, delay }) => (
        <motion.div
          key={label}
          className={`absolute ${cls}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay }}
        >
          <div className="flex items-center gap-2.5 rounded-2xl border border-line-strong bg-carbon/90 p-2 pr-3.5 shadow-2xl shadow-black/40 backdrop-blur-md sm:gap-3 sm:p-2.5 sm:pr-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-soft/[0.06] sm:h-9 sm:w-9">
              <Icon className="h-4 w-4 text-lime" aria-hidden />
            </span>
            <span className="leading-tight">
              <strong className="block font-display text-xs font-medium sm:text-sm">{label}</strong>
              <span className="hidden text-[11px] text-graphite xs:block">{sub}</span>
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 40]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);

  return (
    <section ref={ref} id="topo" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-24 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_30%,black_10%,transparent_70%)]" />
        <motion.div style={{ y: glowY }} className="absolute right-[-10%] top-[-10%] h-[70vmax] w-[70vmax]">
          <div className="animate-drift h-full w-full rounded-full bg-[radial-gradient(circle_at_center,rgb(213_250_114/0.14),transparent_60%)] blur-2xl" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-carbon" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-12 pb-14 md:pb-20 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.p
            className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-soft/70"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            <span>Soluções digitais · IA · Automação</span>
          </motion.p>

          <SplitWords
            as="h1"
            id="hero-title"
            trigger="mount"
            delay={0.2}
            stagger={0.06}
            text={[
              { text: "Tecnologia que transforma a forma como empresas fazem" },
              { text: "negócios.", className: "text-lime" },
            ]}
            className="mt-7 max-w-[17ch] text-[clamp(2.5rem,6.2vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.05em]"
          />

          <motion.p
            className="mt-7 max-w-[52ch] text-base leading-relaxed text-soft/70 md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.85 }}
          >
            Desenvolvemos soluções digitais, inteligência artificial e automações para simplificar operações e
            impulsionar negócios.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col items-stretch gap-3 xs:flex-row xs:items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.95 }}
          >
            <Button href="#contato">Fale sobre seu projeto</Button>
            <Button href="#solucoes" variant="outline">
              Conheça nossas soluções
            </Button>
          </motion.div>

          <motion.dl
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease, delay: 1.1 }}
          >
            {areas.map((a) => (
              <div key={a.key} className="min-w-0">
                <dt className="font-mono text-[11px] text-lime">{a.index}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-soft/75">{a.name}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div style={{ y: stageY }} className="min-w-0 px-2 sm:px-6 lg:col-span-5 lg:px-0">
          <ConnectionArt />
        </motion.div>
      </div>

      {/* Faixa de serviços */}
      <div className="relative border-y border-line py-5" aria-label="O que desenvolvemos">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <ul className="animate-marquee flex w-max gap-10 pr-10">
            {[...capabilities, ...capabilities].map((c, i) => (
              <li
                key={`${c}-${i}`}
                aria-hidden={i >= capabilities.length}
                className="flex items-center gap-10 whitespace-nowrap font-display text-sm uppercase tracking-[0.16em] text-soft/50"
              >
                {c}
                <span className="h-1.5 w-1.5 rotate-45 bg-lime/70" aria-hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
