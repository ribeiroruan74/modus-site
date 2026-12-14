"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, QrCode } from "lucide-react";
import { cases, casesInApproval, type CaseItem } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

function Phone({ src, alt, className = "", sizes }: { src: string; alt: string; className?: string; sizes: string }) {
  return (
    <div className={`relative rounded-[2.2rem] border border-white/15 bg-[#0b0c0b] p-[7px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ${className}`}>
      <div className="relative aspect-[600/1299] overflow-hidden rounded-[1.75rem] bg-soft">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span aria-hidden className="absolute left-1/2 top-2 h-[14px] w-[32%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function FeaturedCase({ c }: { c: CaseItem }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 50, reduced ? 0 : -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 110, reduced ? 0 : -110]);
  const [first, second, third] = c.screens;

  return (
    <article ref={ref} aria-labelledby={`case-${c.slug}`} className="relative overflow-hidden rounded-[2rem] border border-line bg-carbon-2/60">
      <div className="grid lg:grid-cols-12">
        <div className="relative z-10 flex flex-col p-7 sm:p-10 lg:col-span-5 lg:p-12">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-lime px-3 py-1 font-medium text-carbon">Projeto real</span>
            <span className="rounded-full border border-line-strong px-3 py-1 text-soft/70">{c.category}</span>
          </div>
          <h3 id={`case-${c.slug}`} className="mt-8 text-[clamp(2.6rem,5vw,4.25rem)] font-medium leading-none tracking-[-0.05em]">
            {c.name}
          </h3>
          {c.location ? (
            <p className="mt-3 flex items-center gap-2 text-sm text-graphite">
              <MapPin className="h-4 w-4" aria-hidden /> {c.location}
            </p>
          ) : null}
          <p className="mt-6 max-w-[46ch] leading-relaxed text-soft/80">{c.summary}</p>

          <h4 className="mt-9 text-xs uppercase tracking-[0.16em] text-graphite">O que foi entregue</h4>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {c.deliverables.map((d, i) => (
              <li key={d} className="flex items-baseline gap-4 py-3 text-sm">
                <span className="font-mono text-[11px] text-lime">0{i + 1}</span>
                <span className="text-soft/85">{d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-display text-sm font-medium">
              Produto: {c.products.map((p) => (
                <span key={p}>
                  modus<span className="text-lime">.</span>
                  {p}
                </span>
              ))}
            </span>
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-lime hover:text-soft">
                Ver projeto <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
          </div>
        </div>

        {/* Composição visual */}
        <div className="relative min-h-[460px] overflow-hidden sm:min-h-[560px] lg:col-span-7 lg:min-h-[680px]">
          {c.cover ? (
            <Image src={c.cover.src} alt={c.cover.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover opacity-35" />
          ) : null}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-carbon/10 lg:bg-gradient-to-r lg:from-carbon-2 lg:via-carbon/30 lg:to-transparent" />

          <div className="absolute inset-0 flex items-center justify-center gap-[3%] px-4">
            {second ? (
              <motion.div style={{ y: y2 }} className="hidden w-[30%] max-w-[230px] sm:block">
                <Phone src={second.src} alt={second.alt} sizes="230px" className="-rotate-3" />
              </motion.div>
            ) : null}
            {first ? (
              <motion.div style={{ y: y1 }} className="z-10 w-[58%] max-w-[270px] sm:w-[34%]">
                <Phone src={first.src} alt={first.alt} sizes="(min-width: 640px) 270px, 58vw" />
              </motion.div>
            ) : null}
            {third ? (
              <motion.div style={{ y: y2 }} className="hidden w-[30%] max-w-[230px] sm:block">
                <Phone src={third.src} alt={third.alt} sizes="230px" className="rotate-3" />
              </motion.div>
            ) : null}
          </div>

          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-3 rounded-2xl border border-line-strong bg-carbon/85 p-2.5 pr-4 backdrop-blur-md sm:bottom-8 sm:right-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-carbon">
              <QrCode className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-xs leading-snug">
              <strong className="block font-display text-sm font-medium">Acesso por QR Code</strong>
              <span className="text-graphite">o guia abre direto no celular</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Cases() {
  return (
    <section id="cases" aria-labelledby="cases-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="cases-title"
          index="04"
          label="Cases"
          title="Projetos reais, feitos para uso real."
          intro="Mostramos o que entregamos, sem números inventados. Cada case é publicado com autorização do cliente."
        />
        <div className="mt-14 space-y-5 md:mt-20">
          {cases.map((c) => (
            <Reveal key={c.slug}>
              <FeaturedCase c={c} />
            </Reveal>
          ))}
          {casesInApproval > 0 ? (
            <Reveal>
              <div className="flex flex-col gap-4 rounded-3xl border border-dashed border-line-strong p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <p className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong">
                    <Clock className="h-4 w-4 text-lime" aria-hidden />
                  </span>
                  <span>
                    <strong className="block font-display text-lg font-medium tracking-[-0.02em]">Novo case em fase de aprovação.</strong>
                    <span className="text-sm text-graphite">Publicamos projetos apenas depois da autorização de cada cliente.</span>
                  </span>
                </p>
                <a href="#contato" className="inline-flex items-center gap-2 text-sm text-soft hover:text-lime">
                  Quer ser o próximo? <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
