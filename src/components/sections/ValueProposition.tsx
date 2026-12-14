import { pillars } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { ModusPattern } from "@/components/graphics/ModusPattern";

export function ValueProposition() {
  return (
    <section id="proposta" className="relative py-24 md:py-36" aria-labelledby="proposta-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3">
              <span className="inline-block h-3 w-[3px] bg-lime" aria-hidden />
              <span className="text-soft/80">01</span> Proposta
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <Reveal>
              <h2
                id="proposta-title"
                className="text-[clamp(2rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.04em]"
              >
                Seu negócio não precisa de mais complexidade.{" "}
                <span className="text-graphite">Precisa de soluções melhores.</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-9">
              <Reveal delay={0.1} className="md:col-span-5">
                <p className="text-lg leading-relaxed text-soft/75 md:text-xl">
                  A Modus conecta tecnologia, design e inteligência artificial para simplificar processos, melhorar
                  experiências e criar novas possibilidades para empresas.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="hidden md:col-span-4 md:block">
                <ModusPattern count={3} filled={[0]} className="ml-auto h-auto w-full max-w-[16rem] text-graphite/60" />
              </Reveal>
            </div>
          </div>
        </div>

        <ol className="mt-20 grid border-t border-line md:mt-28 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              delay={i * 0.1}
              className={`group relative border-b border-line py-10 md:border-b-0 md:px-8 md:py-12 ${
                i > 0 ? "md:border-l" : "md:pl-0"
              }`}
            >
              <span
                className="absolute left-0 top-0 h-px w-0 bg-lime transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-full md:left-auto"
                aria-hidden
              />
              <div className="flex items-start justify-between">
                <span className="font-display text-sm text-lime">{p.n}</span>
                <span
                  className="h-6 w-6 border-r border-t border-line-strong transition-colors duration-500 group-hover:border-lime"
                  aria-hidden
                />
              </div>
              <h3 className="mt-14 text-2xl font-medium tracking-[-0.02em] md:mt-20 md:text-[1.75rem]">{p.title}</h3>
              <p className="mt-4 max-w-[32ch] leading-relaxed text-graphite">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
