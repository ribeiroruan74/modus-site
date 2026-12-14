"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { steps } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="processo" aria-labelledby="processo-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader id="processo-title" index="05" label="Como trabalhamos" title="Do diagnóstico à evolução contínua." />

        <ol ref={ref} className="relative mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-4 md:gap-6">
          {/* trilho de progresso */}
          <span aria-hidden className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-line-strong md:left-0 md:top-[11px] md:h-px md:w-full" />
          <motion.span
            aria-hidden
            className="absolute left-[11px] top-2 hidden h-px w-full origin-left bg-lime md:left-0 md:top-[11px] md:block"
            style={{ scaleX: progress }}
          />
          <motion.span
            aria-hidden
            className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-lime md:hidden"
            style={{ scaleY: progress }}
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.1} className="group relative pl-12 md:pl-0 md:pt-14">
              <span
                aria-hidden
                className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-line-strong bg-carbon transition-colors duration-500 group-hover:border-lime"
              >
                <span className="h-2 w-2 rounded-full bg-lime" />
              </span>
              <p className="font-mono text-sm text-lime">{s.n}</p>
              <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] md:text-[2rem]">{s.title}</h3>
              <p className="mt-3 max-w-[30ch] leading-relaxed text-graphite">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
