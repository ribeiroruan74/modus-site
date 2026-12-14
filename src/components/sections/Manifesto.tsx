"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SplitWords } from "@/components/ui/SplitWords";
import { Reveal } from "@/components/ui/Reveal";

const body =
  "Muitas empresas ainda convivem com processos manuais, ferramentas que não conversam entre si e oportunidades que se perdem no caminho. A Modus conecta tecnologia às necessidades reais de cada negócio, para que a operação flua, o atendimento responda e o crescimento aconteça.";

const highlight = new Set(["conecta", "tecnologia", "necessidades", "reais"]);

const frictions = [
  { from: "Processos manuais", to: "Fluxos automáticos" },
  { from: "Ferramentas desconectadas", to: "Sistemas integrados" },
  { from: "Oportunidades perdidas", to: "Atendimento imediato" },
];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const clean = word.replace(/[.,]/g, "");
  return (
    <motion.span style={{ opacity }} className={highlight.has(clean) ? "text-lime" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = body.split(" ");

  return (
    <section aria-labelledby="manifesto-title" className="relative py-24 md:py-40">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="font-mono text-lime">00</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            <span>Manifesto</span>
          </p>
        </Reveal>
        <SplitWords
          id="manifesto-title"
          text="A tecnologia precisa trabalhar a favor do seu negócio."
          className="mt-8 max-w-[18ch] text-[clamp(2.4rem,6.6vw,6rem)] font-medium leading-[0.98] tracking-[-0.05em]"
        />

        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 lg:grid-cols-12">
          <p
            ref={ref}
            className="font-display text-[clamp(1.35rem,2.7vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.025em] lg:col-span-8 lg:col-start-5"
          >
            {reduced
              ? body
              : words.map((w, i) => (
                  <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
                ))}
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-24 md:grid-cols-3">
          {frictions.map((f, i) => (
            <Reveal as="li" key={f.from} delay={i * 0.08} className="group bg-carbon p-6 md:p-8">
              <p className="text-sm text-graphite line-through decoration-graphite/60">{f.from}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-line-strong to-lime/60 transition-all duration-700 group-hover:to-lime" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-lime" aria-hidden />
              </div>
              <p className="mt-6 font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">{f.to}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
