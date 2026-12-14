"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Brain, Check, Globe, Workflow } from "lucide-react";
import { pillars } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Mascot } from "@/components/brand/Mascot";

const icons = { web: Globe, ai: Brain, flow: Workflow } as const;
const ease = [0.16, 1, 0.3, 1] as const;

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="solucoes-title"
          index="01"
          label="Soluções"
          title="Três frentes. Um mesmo ecossistema."
          intro="Presença, inteligência e automação funcionam melhor juntas: o site atrai, a IA atende e qualifica, o Flow executa o que vem depois."
        />

        {/* Conector do ecossistema (desktop) */}
        <div className="relative mt-16 hidden md:block" aria-hidden>
          <div className="flex justify-center">
            <motion.div
              className="relative z-10 flex items-center gap-3 rounded-full border border-line-strong bg-carbon-2 py-2 pl-2 pr-5"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-carbon">
                <Mascot className="h-5 w-auto" />
              </span>
              <span className="font-display text-sm font-medium">
                modus<span className="text-lime">.</span> ecossistema
              </span>
            </motion.div>
          </div>
          <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="h-[110px] w-full">
            {[200, 600, 1000].map((x, i) => (
              <g key={x}>
                <motion.path
                  d={`M600 0 C600 60 ${x} 40 ${x} 110`}
                  fill="none"
                  stroke="rgb(245 245 240 / 0.18)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.1 }}
                />
                <path
                  d={`M600 0 C600 60 ${x} 40 ${x} 110`}
                  fill="none"
                  stroke="var(--color-lime)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  className="animate-flow-dash"
                  style={{ animationDelay: `${i * -1.1}s` }}
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-0 md:grid-cols-3 md:gap-0 md:overflow-hidden md:rounded-3xl md:border md:border-line">
          {pillars.map((p, i) => {
            const Icon = icons[p.key];
            const external = p.cta.href.startsWith("/");
            return (
              <Reveal
                key={p.key}
                delay={i * 0.1}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-carbon p-7 transition-colors duration-500 hover:bg-carbon-2 md:rounded-none md:border-0 md:p-10 ${
                  i > 0 ? "md:border-l md:border-line" : ""
                }`}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-carbon transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-graphite">0{i + 1}</span>
                </div>
                <p
                  className="mt-10 font-display text-[clamp(3.5rem,7vw,5.5rem)] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(245_245_240/0.35)] transition-colors duration-500 group-hover:text-soft group-hover:[-webkit-text-stroke:1px_transparent]"
                  aria-hidden
                >
                  {p.label}
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em]">
                  <span className="sr-only">{p.label}: </span>
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-graphite">{p.text}</p>
                <ul className="mt-7 space-y-3 border-t border-line pt-6">
                  {p.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-soft/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={p.cta.href}
                  className="mt-auto inline-flex items-center gap-2 pt-9 text-sm font-medium text-soft transition-colors hover:text-lime"
                >
                  {p.cta.label}
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${external ? "" : "rotate-90"}`}
                    aria-hidden
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
