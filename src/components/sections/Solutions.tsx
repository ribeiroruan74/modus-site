import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { areas, type AreaKey } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { AiVisual, AutomationVisual, DigitalVisual } from "@/components/graphics/AreaVisuals";

const visuals: Record<AreaKey, () => React.JSX.Element> = {
  digital: DigitalVisual,
  ai: AiVisual,
  automation: AutomationVisual,
};

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="solucoes-title"
          index="01"
          label="Áreas de atuação"
          title="Três especialidades. Uma mesma forma de resolver."
          intro="Identificamos o desafio e combinamos o que for preciso: presença digital, inteligência artificial e automação, juntas ou separadas."
        />

        <div className="mt-16 space-y-6 md:mt-24 md:space-y-8">
          {areas.map((a, i) => {
            const Visual = visuals[a.key];
            const internal = a.proof.href.startsWith("#");
            return (
              <Reveal key={a.key}>
                <article
                  aria-labelledby={`area-${a.key}`}
                  className="group relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] border border-line bg-carbon-2/40 p-6 transition-colors duration-500 hover:border-line-strong sm:p-8 lg:grid-cols-12 lg:gap-14 lg:p-12"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                  />
                  <div className={`min-w-0 lg:col-span-5 ${i % 2 ? "lg:order-last" : ""}`}>
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-carbon transition-transform duration-500 group-hover:-rotate-6">
                        <a.Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="font-mono text-sm text-graphite">{a.index} / 03</span>
                    </div>
                    <h3 id={`area-${a.key}`} className="mt-8 text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.045em]">
                      {a.name}
                    </h3>
                    <p className="mt-4 font-display text-xl tracking-[-0.02em] text-soft/80">{a.description}</p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                      {a.services.map((s) => (
                        <li key={s} className="rounded-full border border-line-strong px-3 py-1.5 text-sm text-soft/80 transition-colors duration-300 hover:border-lime hover:text-soft">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                      <Button href="#contato">Fale sobre seu projeto</Button>
                      <Link href={a.proof.href} className="group/link inline-flex items-center gap-2 text-sm text-soft/75 transition-colors hover:text-lime">
                        {a.proof.label}
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 ${internal ? "rotate-90" : ""}`}
                          aria-hidden
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="relative min-w-0 lg:col-span-7">
                    <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgb(213_250_114/0.07),transparent_70%)]" />
                    <div className="relative">
                      <Visual />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
