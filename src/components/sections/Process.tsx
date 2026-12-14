"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { steps } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="como-funciona" className="relative border-t border-line py-24 md:py-36" aria-labelledby="processo-title">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Como funciona"
          title={
            <span id="processo-title">
              Do primeiro contato à <span className="text-lime">evolução contínua</span>.
            </span>
          }
          intro="Um processo claro, em quatro etapas, para que você saiba exatamente o que acontece em cada fase do projeto."
        />

        <ol ref={ref} className="relative mt-16 grid gap-0 md:mt-24 lg:grid-cols-4">
          {/* trilha horizontal (desktop) */}
          <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-line lg:block" aria-hidden>
            <motion.div className="h-full origin-left bg-lime" style={{ scaleX: progress }} />
          </div>
          {/* trilha vertical (mobile/tablet) */}
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-line lg:hidden" aria-hidden>
            <motion.div className="h-full w-full origin-top bg-lime" style={{ scaleY: progress }} />
          </div>

          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.12} className="relative pb-14 pl-12 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-10">
              <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center bg-carbon lg:relative" aria-hidden>
                <span className="h-6 w-6 rotate-45 scale-[0.6] border border-lime bg-carbon" />
              </span>
              <p className="font-display text-sm text-graphite lg:mt-10">Etapa {s.n}</p>
              <h3 className="mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-4 max-w-[30ch] leading-relaxed text-graphite">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
