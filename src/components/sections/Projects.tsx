"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Brain, Plus, Workflow } from "lucide-react";
import { kindLabel, projects, type Project } from "@/content/home";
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

function KindBadge({ p }: { p: Project }) {
  return p.kind === "projeto" ? (
    <span className="rounded-full bg-lime px-3 py-1 text-xs font-medium text-carbon">{kindLabel[p.kind]}</span>
  ) : (
    <span className="rounded-full border border-lime/50 px-3 py-1 text-xs text-lime">{kindLabel[p.kind]}</span>
  );
}

function ProjectLink({ p, className = "" }: { p: Project; className?: string }) {
  const cls = `group/link inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-carbon transition-colors hover:bg-soft ${className}`;
  const icon = <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden />;
  return p.link.external ? (
    <a href={p.link.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${p.link.label}: ${p.name} (abre em nova aba)`}>
      {p.link.label} {icon}
    </a>
  ) : (
    <Link href={p.link.href} className={cls} aria-label={`${p.link.label}: ${p.name}`}>
      {p.link.label} {icon}
    </Link>
  );
}

function FeaturedProject({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 50, reduced ? 0 : -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 110, reduced ? 0 : -110]);
  const [first, second, third] = p.screens ?? [];

  return (
    <article ref={ref} aria-labelledby={`proj-${p.slug}`} className="relative overflow-hidden rounded-[2rem] border border-line bg-carbon-2/60">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative z-10 flex min-w-0 flex-col p-7 sm:p-10 lg:col-span-5 lg:p-12">
          <div className="flex flex-wrap items-center gap-2">
            <KindBadge p={p} />
            <span className="rounded-full border border-line-strong px-3 py-1 text-xs text-soft/70">{p.category}</span>
          </div>
          <h3 id={`proj-${p.slug}`} className="mt-8 text-[clamp(2.6rem,5vw,4.25rem)] font-medium leading-none tracking-[-0.05em]">
            {p.name}
          </h3>
          <p className="mt-6 max-w-[46ch] leading-relaxed text-soft/80">{p.summary}</p>
          <h4 className="mt-9 text-xs uppercase tracking-[0.16em] text-graphite">O que foi entregue</h4>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {p.highlights.map((d, i) => (
              <li key={d} className="flex items-baseline gap-4 py-3 text-sm">
                <span className="font-mono text-[11px] text-lime">0{i + 1}</span>
                <span className="text-soft/85">{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ProjectLink p={p} />
          </div>
        </div>

        <div className="relative min-h-[460px] overflow-hidden sm:min-h-[560px] lg:col-span-7 lg:min-h-[640px]">
          {p.cover ? (
            <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover opacity-35" />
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
        </div>
      </div>
    </article>
  );
}

/** Miniatura ilustrativa das demonstrações (não é captura de cliente). */
function DemoThumb({ p }: { p: Project }) {
  if (p.area === "ai") {
    return (
      <div aria-hidden className="flex h-full flex-col justify-end gap-2 p-5">
        <span className="ml-auto w-[70%] rounded-2xl rounded-br-sm bg-soft/[0.08] px-3 py-2 text-[11px] text-soft/80">Quero aumentar as vendas</span>
        <span className="w-[78%] rounded-2xl rounded-bl-sm bg-lime px-3 py-2 text-[11px] text-carbon">Entendi. Quantos contatos vocês recebem por semana?</span>
        <div className="mt-2 flex gap-1.5">
          {["Interesse", "Volume", "Qualificado"].map((t, i) => (
            <span key={t} className={`rounded-full px-2.5 py-1 text-[10px] ${i === 2 ? "bg-lime/15 text-lime" : "border border-line text-soft/60"}`}>
              {t}
            </span>
          ))}
        </div>
        <Brain className="absolute right-5 top-5 h-5 w-5 text-lime" />
      </div>
    );
  }
  return (
    <div aria-hidden className="relative h-full bg-[radial-gradient(circle,#777c7830_1px,transparent_1px)] bg-[length:14px_14px] p-5">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M 22 30 L 40 30 M 58 30 C 66 30 66 14 76 14 M 58 30 C 66 30 66 46 76 46" stroke="#d5fa72" strokeWidth="1.2" fill="none" vectorEffect="non-scaling-stroke" className="animate-flow-dash" pathLength={120} />
        <path d="M 22 30 L 40 30 M 58 30 C 66 30 66 14 76 14 M 58 30 C 66 30 66 46 76 46" stroke="#777c7880" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      {[
        { l: "Lead", x: 4, y: 40 },
        { l: "IA", x: 40, y: 40 },
        { l: "CRM", x: 76, y: 14 },
        { l: "Vendas", x: 76, y: 66 },
      ].map((n) => (
        <span key={n.l} className="absolute -translate-y-1/2 rounded-lg border border-line-strong bg-carbon px-2.5 py-1.5 text-[10px] text-soft/85" style={{ left: `${n.x}%`, top: `${n.y + 10}%` }}>
          {n.l}
        </span>
      ))}
      <Workflow className="absolute right-5 top-5 h-5 w-5 text-lime" />
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article aria-labelledby={`proj-${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-carbon-2/50 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-carbon transition-transform duration-700 group-hover:scale-[1.02]">
        <DemoThumb p={p} />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-2">
          <KindBadge p={p} />
          <span className="text-xs text-graphite">{p.category}</span>
        </div>
        <h3 id={`proj-${p.slug}`} className="mt-5 text-3xl font-medium tracking-[-0.04em]">
          {p.name}
        </h3>
        <p className="mt-3 leading-relaxed text-graphite">{p.summary}</p>
        <ul className="mt-5 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 text-sm text-soft/80">
              <span className="h-1.5 w-1.5 rotate-45 bg-lime" aria-hidden /> {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <ProjectLink p={p} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="projetos" aria-labelledby="projetos-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="projetos-title"
          index="03"
          label="Projetos"
          title="Tecnologia aplicada a projetos reais."
          intro="Projetos desenvolvidos e demonstrações interativas, sempre identificados como tal. Sem números ou resultados inventados."
        />
        <div className="mt-14 space-y-5 md:mt-20">
          {featured.map((p) => (
            <Reveal key={p.slug}>
              <FeaturedProject p={p} />
            </Reveal>
          ))}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08} className="min-w-0">
                <ProjectCard p={p} />
              </Reveal>
            ))}
            <Reveal delay={0.16} className="min-w-0 md:col-span-2 xl:col-span-1">
              <a
                href="#contato"
                className="group flex h-full min-h-[280px] flex-col justify-between rounded-[2rem] border border-dashed border-line-strong p-7 transition-colors duration-500 hover:border-lime"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong transition-[transform,border-color] duration-500 group-hover:rotate-90 group-hover:border-lime">
                  <Plus className="h-5 w-5 text-lime" aria-hidden />
                </span>
                <span>
                  <strong className="block font-display text-3xl font-medium tracking-[-0.04em]">Seu projeto aqui.</strong>
                  <span className="mt-3 block leading-relaxed text-graphite">
                    Conte o desafio da sua empresa e vamos desenhar a solução juntos.
                  </span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-soft group-hover:text-lime">
                    Fale sobre seu projeto <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
