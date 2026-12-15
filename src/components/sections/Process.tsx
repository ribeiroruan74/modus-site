"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { steps } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(v <= 0.02 ? -1 : Math.min(steps.length - 1, Math.floor(v * steps.length * 1.05)));
  });

  return (
    <section id="processo" aria-labelledby="processo-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader id="processo-title" index="04" label="Como trabalhamos" title="Da necessidade à solução." />

        <ol ref={ref} className="relative mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-line-strong md:left-0 md:top-[11px] md:h-px md:w-full" />
          <motion.span aria-hidden className="absolute left-0 top-[11px] hidden h-px w-full origin-left bg-lime md:block" style={{ scaleX: reduced ? 1 : progress }} />
          <motion.span aria-hidden className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-lime md:hidden" style={{ scaleY: reduced ? 1 : progress }} />
          {steps.map((s, i) => {
            const on = Boolean(reduced) || i <= active;
            return (
              <li key={s.n} className="relative pl-12 md:pl-0 md:pt-14">
                <span
                  aria-hidden
                  className={`absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border bg-carbon transition-[border-color,transform] duration-500 ${
                    on ? "scale-110 border-lime" : "border-line-strong"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full transition-colors duration-500 ${on ? "bg-lime" : "bg-graphite/50"}`} />
                </span>
                <motion.div
                  animate={{ opacity: on ? 1 : 0.35, y: on || reduced ? 0 : 12 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-mono text-sm text-lime">{s.n}</p>
                  <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] md:text-[2.25rem]">{s.title}</h3>
                  <p className="mt-3 max-w-[30ch] leading-relaxed text-graphite">{s.text}</p>
                </motion.div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex flex-col gap-5 rounded-3xl border border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-[48ch] text-soft/80">
            Trabalhamos por projeto, com escopo definido desde o início. Depois da entrega, o suporte é opcional.
          </p>
          <Button href="#contato" className="shrink-0">
            Fale sobre seu projeto
          </Button>
        </div>
      </div>
    </section>
  );
}
