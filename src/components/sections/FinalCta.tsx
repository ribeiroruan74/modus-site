import { Reveal } from "@/components/ui/Reveal";
import { SplitWords } from "@/components/ui/SplitWords";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]" />
        <svg viewBox="0 0 800 400" className="absolute left-1/2 top-1/2 h-[140%] w-[140%] max-w-none -translate-x-1/2 -translate-y-1/2 text-soft/[0.07]">
          {[80, 140, 200].map((r) => (
            <circle key={r} cx="400" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>
      </div>
      <div className="container-x text-center">
        <Reveal>
          <p className="eyebrow">Próximo passo</p>
        </Reveal>
        <SplitWords
          id="cta-title"
          text={[{ text: "Seu negócio tem um desafio." }, { text: "Nós desenvolvemos a solução.", className: "text-lime" }]}
          className="mx-auto mt-8 max-w-[18ch] text-[clamp(2.3rem,6vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.05em]"
        />
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-[48ch] text-lg leading-relaxed text-soft/70">
            Conte-nos sobre sua empresa e descubra como podemos transformar suas necessidades em soluções tecnológicas.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href="#contato">Fale sobre seu projeto</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
