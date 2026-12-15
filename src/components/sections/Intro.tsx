"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SplitWords } from "@/components/ui/SplitWords";
import { Reveal } from "@/components/ui/Reveal";
import { shifts } from "@/content/home";

const body =
  "Cada empresa possui desafios diferentes. Por isso, nosso trabalho começa entendendo o negócio e identificando onde a tecnologia pode gerar valor.";
const highlight = new Set(["entendendo", "negócio", "valor"]);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const clean = word.replace(/[.,]/g, "");
  return (
    <motion.span style={{ opacity }} className={highlight.has(clean) ? "text-lime" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = body.split(" ");

  return (
    <section aria-labelledby="intro-title" className="relative py-24 md:py-40">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="font-mono text-lime">00</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            <span>A Modus</span>
          </p>
        </Reveal>
        <SplitWords
          id="intro-title"
          text={[{ text: "Não entregamos apenas tecnologia." }, { text: "Desenvolvemos soluções.", className: "text-lime" }]}
          className="mt-8 max-w-[18ch] text-[clamp(2.3rem,6vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.05em]"
        />

        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5">
            <p ref={ref} className="font-display text-[clamp(1.35rem,2.7vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.025em]">
              {reduced
                ? body
                : words.map((w, i) => (
                    <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
                  ))}
            </p>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-graphite">
                Combinamos estratégia, desenvolvimento e tecnologia para criar soluções alinhadas às necessidades de cada
                operação.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="mb-4 hidden grid-cols-[1fr_auto_1fr] items-center gap-6 px-8 text-xs uppercase tracking-[0.16em] text-graphite md:grid">
            <span>Antes</span>
            <span />
            <span className="text-right text-lime">Com a solução certa</span>
          </div>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line">
            {shifts.map((f, i) => (
              <Reveal
                as="li"
                key={f.from}
                delay={i * 0.08}
                className="group grid grid-cols-1 items-center gap-4 bg-carbon p-6 transition-colors duration-500 hover:bg-carbon-2 md:grid-cols-[1fr_minmax(8rem,16rem)_1fr] md:gap-8 md:px-8 md:py-7"
              >
                <p className="text-graphite line-through decoration-graphite/50">{f.from}</p>
                <div className="flex items-center gap-3" aria-hidden>
                  <span className="relative h-px flex-1 overflow-hidden bg-line-strong">
                    <span className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
                  </span>
                  <span className="h-2 w-2 rotate-45 bg-lime" />
                </div>
                <p className="font-display text-xl font-medium tracking-[-0.02em] md:text-right md:text-2xl">
                  <span className="sr-only">para </span>
                  {f.to}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
