import { principles } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { ModusPattern } from "@/components/graphics/ModusPattern";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden border-t border-line py-24 md:py-36" aria-labelledby="sobre-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3">
              <span className="inline-block h-3 w-[3px] bg-lime" aria-hidden />
              <span className="text-soft/80">06</span> Sobre a Modus
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <Reveal>
              <h2
                id="sobre-title"
                className="text-[clamp(2.5rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em]"
              >
                Uma nova forma de fazer <span className="text-lime">negócios.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
          <Reveal delay={0.05} className="lg:col-span-5 lg:col-start-4">
            <p className="text-lg leading-relaxed text-soft/80 md:text-xl">
              Acreditamos que a tecnologia deve simplificar, não complicar. A Modus nasceu para aproximar empresas de
              soluções digitais inteligentes, conectando design, automação e inteligência artificial para transformar a
              maneira como os negócios funcionam.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="leading-relaxed text-graphite">
              Não somos uma agência tradicional. Somos uma empresa de tecnologia que parte dos desafios reais da operação
              para desenhar soluções que fazem sentido para pequenas e médias empresas: sem excesso, sem jargão, com foco
              no que gera resultado.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-20 md:mt-28">
          <ModusPattern count={10} filled={[2, 7]} className="h-auto w-full text-graphite/50" />
        </Reveal>

        <ul className="mt-10 grid gap-px bg-line md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1} className="bg-carbon p-8 md:p-10">
              <span className="font-display text-sm text-lime">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
