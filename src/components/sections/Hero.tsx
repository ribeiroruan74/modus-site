"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ArchitectureVisual } from "@/components/graphics/ArchitectureVisual";
import { ModusSymbol } from "@/components/brand/ModusSymbol";

const ease = [0.16, 1, 0.3, 1] as const;

const lines = [
  [{ t: "Tecnologia" }, { t: "para" }],
  [{ t: "operar,", hl: true }, { t: "atender", hl: true }],
  [{ t: "e" }, { t: "crescer.", hl: true }],
];

const capabilities = ["Sites", "Automações", "Inteligência artificial", "Integração de processos"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.12]);

  return (
    <section
      id="topo"
      ref={ref}
      className="relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36 lg:min-h-[100svh] lg:pt-40"
      aria-labelledby="hero-title"
    >
      {/* linhas verticais de grade */}
      <div className="grid-lines pointer-events-none absolute inset-0 -z-20 opacity-60" aria-hidden />

      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Texto */}
        <div className="relative z-10 lg:col-span-7 lg:pt-10">
          <motion.p
            className="eyebrow mb-8 flex items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="inline-block h-3 w-[3px] bg-lime" aria-hidden />
            Uma nova forma de fazer negócios
          </motion.p>

          <h1
            id="hero-title"
            className="text-[clamp(2.6rem,6.6vw,6rem)] font-medium leading-[0.95] tracking-[-0.045em]"
          >
            {lines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.15 + li * 0.1 }}
                >
                  {line.map((w, wi) => (
                    <span key={wi} className={w.hl ? "text-lime" : undefined}>
                      {w.t}
                      {wi < line.length - 1 ? " " : ""}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-[40ch] text-base leading-relaxed text-soft/70 md:mt-10 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
          >
            Sites, automações e inteligência artificial para empresas que querem trabalhar melhor, atender mais
            rápido e crescer com eficiência.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.68 }}
          >
            <Button href="#solucoes">Conhecer soluções</Button>
            <Button href="#contato" variant="outline">
              Falar com um especialista
            </Button>
          </motion.div>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-5">
          <motion.div
            className="clip-corner relative ml-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden [--cut:44px] sm:aspect-[5/5] lg:aspect-[4/5.4] lg:max-w-none"
            initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            animate={{
              clipPath: "polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 0 100%)",
            }}
            transition={{ duration: 1.4, ease, delay: 0.2 }}
          >
            <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
              <ArchitectureVisual className="h-full w-full" />
            </motion.div>
          </motion.div>

          {/* moldura angular em verde-limão sobreposta */}
          <svg
            viewBox="0 0 400 500"
            className="pointer-events-none absolute -left-4 top-[8%] h-[78%] w-auto overflow-visible sm:-left-10 lg:-left-20"
            fill="none"
            aria-hidden
          >
            <motion.path
              d="M0 500 L0 230 L150 80 L300 80 L300 30"
              stroke="var(--color-lime)"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease, delay: 0.9 }}
            />
            <motion.path
              d="M40 500 L40 250 L170 120"
              stroke="var(--color-lime)"
              strokeOpacity={0.35}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease, delay: 1.2 }}
            />
          </svg>

          <motion.div
            className="absolute -bottom-6 left-0 flex items-center gap-4 bg-carbon py-4 pr-6 sm:-left-6 sm:pl-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.3 }}
          >
            <ModusSymbol className="h-5 w-auto text-lime" />
            <span className="text-sm leading-snug text-soft/70">
              Tecnologia, design e
              <br />
              inteligência artificial.
            </span>
          </motion.div>
        </div>
      </div>

      {/* faixa de capacidades */}
      <div className="container-x mt-20 md:mt-28">
        <motion.div
          className="flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-graphite">
            {capabilities.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-1 w-1 bg-lime" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
          <a
            href="#proposta"
            className="group hidden items-center gap-3 text-sm text-soft/60 transition-colors hover:text-soft md:inline-flex"
          >
            Role para explorar
            <span className="flex h-9 w-9 items-center justify-center border border-line-strong transition-colors group-hover:border-lime">
              <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
