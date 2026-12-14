"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Brain, Globe, Workflow } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SplitWords } from "@/components/ui/SplitWords";
import { MascotLive } from "@/components/brand/MascotLive";

const ease = [0.16, 1, 0.3, 1] as const;

const capabilities = [
  "Sites institucionais",
  "Landing pages",
  "Agentes de IA",
  "Atendimento inteligente",
  "Automação de processos",
  "Integração de sistemas",
  "Guias digitais",
  "Manutenção e evolução",
];

const chips = [
  { label: "modus.web", Icon: Globe, cls: "left-[-12%] top-[10%] sm:left-[-10%]", delay: 0.9, float: "0s" },
  { label: "modus.ai", Icon: Brain, cls: "right-[-14%] top-[46%] sm:right-[-12%] lg:right-[-5%] xl:right-[-10%]", delay: 1.05, float: "-2s" },
  { label: "modus.flow", Icon: Workflow, cls: "bottom-[6%] left-[-6%] sm:left-[-4%]", delay: 1.2, float: "-4s" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 50]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);

  return (
    <section ref={ref} id="topo" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-24 md:pt-32">
      {/* Fundo: grade, brilho lime e vinheta */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_30%,black_10%,transparent_70%)]" />
        <motion.div style={{ y: glowY }} className="absolute right-[-10%] top-[-10%] h-[70vmax] w-[70vmax]">
          <div className="animate-drift h-full w-full rounded-full bg-[radial-gradient(circle_at_center,rgb(213_250_114/0.16),transparent_60%)] blur-2xl" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-carbon" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-10 pb-14 md:pb-20 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:gap-8">
        {/* Palco do mascote */}
        <motion.div style={{ y: stageY }} className="order-first lg:order-last lg:col-span-5">
          <motion.div
            className="relative mx-auto aspect-square w-[min(64vw,280px)] sm:w-[min(52vw,360px)] lg:w-full lg:max-w-[500px]"
            initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.15 }}
          >
            {/* órbita */}
            <svg viewBox="0 0 200 200" aria-hidden className="animate-spin-slow absolute inset-[-12%] h-[124%] w-[124%] text-soft/15">
              <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 3" />
              <circle cx="100" cy="2" r="1.6" className="fill-lime" />
            </svg>
            <div className="relative h-full w-full overflow-hidden rounded-[22%] bg-lime shadow-[0_40px_120px_-30px_rgb(213_250_114/0.45)]">
              <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full text-carbon/[0.07]">
                {[18, 30, 42, 54].map((r) => (
                  <circle key={r} cx="50" cy="52" r={r} fill="none" stroke="currentColor" strokeWidth="0.35" />
                ))}
              </svg>
              <div className="animate-float absolute inset-0 flex items-center justify-center">
                <MascotLive className="w-[60%] text-carbon" />
              </div>
            </div>
            {chips.map(({ label, Icon, cls, delay, float }) => (
              <motion.div
                key={label}
                className={`absolute ${cls}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay }}
              >
                <span
                  className="animate-float flex items-center gap-2 rounded-full border border-line-strong bg-carbon/90 px-3 py-2 font-display text-xs font-medium text-soft shadow-2xl shadow-black/40 backdrop-blur-md sm:px-4 sm:py-2.5 sm:text-sm"
                  style={{ animationDelay: float }}
                >
                  <Icon className="h-3.5 w-3.5 text-lime sm:h-4 sm:w-4" aria-hidden />
                  <span>
                    {label.split(".")[0]}
                    <span className="text-lime">.</span>
                    {label.split(".")[1]}
                  </span>
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Texto */}
        <motion.div style={{ y: textY }} className="text-center lg:col-span-7 lg:text-left">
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
            <span className="hidden xs:inline">MODUS SOLUTIONS ·</span> Tecnologia para negócios
          </motion.p>

          <SplitWords
            as="h1"
            id="hero-title"
            trigger="mount"
            delay={0.2}
            stagger={0.08}
            text={[{ text: "Uma nova forma de fazer" }, { text: "negócios.", className: "text-lime" }]}
            className="mx-auto mt-6 max-w-[14ch] text-[clamp(2.75rem,7.2vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.055em] lg:mx-0"
          />

          <motion.p
            className="mt-6 font-display text-lg font-medium tracking-[-0.02em] text-soft/85 md:text-2xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
          >
            Tecnologia para operar melhor. <span className="text-soft/55">Atender mais.</span>{" "}
            <span className="text-soft/35">Crescer.</span>
          </motion.p>

          <motion.p
            className="mx-auto mt-5 max-w-[50ch] text-base leading-relaxed text-graphite md:text-lg lg:mx-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.85 }}
          >
            Desenvolvemos sites, inteligência artificial e automações que ajudam empresas a simplificar processos,
            aproveitar oportunidades e evoluir.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col items-stretch justify-center gap-3 xs:flex-row xs:items-center lg:justify-start"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.95 }}
          >
            <Button href="#solucoes">Conhecer soluções</Button>
            <Button href="#demonstracoes" variant="outline">
              Explorar demonstrações
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Faixa de capacidades */}
      <div className="relative border-y border-line py-5" aria-label="O que fazemos">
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
