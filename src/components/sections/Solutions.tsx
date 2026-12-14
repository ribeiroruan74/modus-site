"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { products, solutions } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ease = [0.16, 1, 0.3, 1] as const;

function productName(key: string) {
  return products.find((p) => p.key === key)?.name ?? "";
}

export function Solutions() {
  const [active, setActive] = useState(0);
  const current = solutions[active];

  return (
    <section id="solucoes" className="relative border-t border-line bg-carbon-2/40 py-24 md:py-36" aria-labelledby="solucoes-title">
      <div className="container-x">
        <SectionHeader
          index="03"
          label="Soluções"
          title={
            <span id="solucoes-title">
              Reconhece algum destes <span className="text-lime">desafios</span>?
            </span>
          }
          intro="Antes de falar de tecnologia, falamos do seu negócio. Estes são alguns dos problemas que resolvemos todos os dias."
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12">
          {/* lista de problemas */}
          <ol className="border-t border-line lg:col-span-7">
            {solutions.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.problem} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`sol-panel-${i}`}
                    className="group flex w-full items-start gap-5 py-6 text-left md:gap-8 md:py-7"
                  >
                    <span
                      className={`mt-1 font-display text-sm transition-colors duration-300 ${isActive ? "text-lime" : "text-graphite"}`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium leading-tight tracking-[-0.025em] transition-colors duration-300 ${
                        isActive ? "text-soft" : "text-soft/45 group-hover:text-soft/80"
                      }`}
                    >
                      {s.problem}
                    </span>
                    <Plus
                      aria-hidden
                      className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-500 ${isActive ? "rotate-45 text-lime" : "text-graphite"}`}
                    />
                  </button>

                  {/* painel inline no mobile/tablet */}
                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        id={`sol-panel-${i}`}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="mb-7 ml-9 border-l border-lime pl-5 md:ml-14">
                          <p className="font-medium text-soft">{s.solution}</p>
                          <p className="mt-2 leading-relaxed text-graphite">{s.detail}</p>
                          <p className="mt-4 font-display text-sm font-bold">
                            {productName(s.product)}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* painel de solução (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="clip-corner relative min-h-[26rem] border border-line bg-carbon p-10 [--cut:36px]">
                <svg className="pointer-events-none absolute right-0 top-0 h-9 w-9" viewBox="0 0 36 36" aria-hidden>
                  <line x1="0" y1="0" x2="36" y2="36" stroke="var(--color-lime)" />
                </svg>
                <p className="eyebrow">A solução</p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease }}
                    aria-live="polite"
                  >
                    <p className="mt-10 font-display text-[2.125rem] font-medium leading-[1.08] tracking-[-0.03em]">
                      {current.solution}
                    </p>
                    <p className="mt-6 leading-relaxed text-graphite">{current.detail}</p>
                    <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
                      <span className="text-sm text-graphite">Produto indicado</span>
                      <a href="#produtos" className="font-display text-xl font-bold tracking-[-0.03em] hover:text-lime">
                        {productName(current.product)}
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
