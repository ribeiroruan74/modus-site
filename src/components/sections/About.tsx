import { aboutFacts } from "@/content/home";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SplitWords } from "@/components/ui/SplitWords";
import { Mascot } from "@/components/brand/Mascot";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-lime px-6 pb-40 pt-14 text-carbon sm:px-10 md:px-14 md:py-20">
          <Mascot
            aria-hidden
            className="pointer-events-none absolute -bottom-10 -right-[4%] w-[40%] max-w-[360px] text-carbon sm:-bottom-[9%] sm:w-[30%] lg:-bottom-[12%] lg:w-[24%]"
            eyeColor="#F5F5F0"
          />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-3">
              <p className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.18em] text-carbon/70">
                <span className="font-mono">07</span>
                <span className="h-px w-8 bg-carbon/30" aria-hidden />
                Sobre a Modus
              </p>
            </Reveal>
            <div className="lg:col-span-9">
              <SplitWords
                id="sobre-title"
                text="Uma nova forma de fazer negócios."
                className="max-w-[14ch] text-[clamp(2.3rem,6vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.05em]"
              />
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-carbon/85 md:text-xl">
                  A {siteConfig.legalName} é uma empresa de soluções tecnológicas especializada em desenvolvimento digital,
                  inteligência artificial e automação de processos.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-[54ch] leading-relaxed text-carbon/75">
                  Desenvolvemos soluções personalizadas para empresas que desejam fortalecer sua presença digital, otimizar
                  operações e aproveitar melhor as possibilidades da tecnologia.
                </p>
                <p className="mt-4 max-w-[54ch] leading-relaxed text-carbon/75">
                  Nosso trabalho começa entendendo cada negócio, seus desafios e suas oportunidades.
                </p>
              </Reveal>
            </div>
          </div>

          <ul className="relative mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-carbon/15 md:mt-20 md:grid-cols-3 lg:mr-[22%]">
            {aboutFacts.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="bg-lime p-6 md:p-7">
                <p className="font-mono text-xs text-carbon/60">0{i + 1}</p>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-carbon/70">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
