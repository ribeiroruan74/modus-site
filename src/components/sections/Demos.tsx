import { Brain, Info, Workflow } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { AiPreview } from "@/components/demos/previews/AiPreview";
import { FlowPreview } from "@/components/demos/previews/FlowPreview";

const demos = [
  {
    key: "ai",
    Icon: Brain,
    product: ["modus", "ai"],
    title: "Inteligência artificial aplicada ao atendimento.",
    text: "Demonstração de inteligência artificial aplicada ao atendimento e à qualificação de oportunidades. Converse com o agente e veja cada mensagem virar informação.",
    points: ["Conversa demonstrativa com texto livre ou cenários prontos", "Dados identificados em tempo real", "Qualificação da oportunidade e histórico"],
    cta: "Abrir demonstração Modus.AI",
    href: siteConfig.demos.ai,
    Preview: AiPreview,
  },
  {
    key: "flow",
    Icon: Workflow,
    product: ["modus", "flow"],
    title: "Processos comerciais organizados automaticamente.",
    text: "Demonstração de automação de processos e organização de oportunidades comerciais. Acompanhe o contato qualificado percorrer um fluxo com etapas, decisões e registros.",
    points: ["Visualização do fluxo com nós conectados", "Etapas automatizadas com estados de execução", "Logs e resultados de cada execução"],
    cta: "Abrir demonstração Modus.Flow",
    href: siteConfig.demos.flow,
    Preview: FlowPreview,
  },
] as const;

export function Demos() {
  return (
    <section id="demonstracoes" aria-labelledby="demos-title" className="relative overflow-hidden py-24 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[50rem] w-[80rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(213_250_114/0.06),transparent_60%)]"
      />
      <div className="container-x">
        <SectionHeader
          id="demos-title"
          index="02"
          label="Demonstrações interativas"
          title="Veja o que podemos desenvolver."
          intro="Conheça algumas aplicações práticas da tecnologia em operações empresariais. As prévias abaixo usam a mesma lógica das demonstrações completas."
        />

        <div className="mt-16 space-y-6 md:mt-24 md:space-y-8">
          {demos.map(({ key, Icon, product, title, text, points, cta, href, Preview }, i) => (
            <Reveal key={key}>
              <article
                aria-labelledby={`demo-${key}`}
                className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] border border-line bg-carbon-2/50 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12"
              >
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-last" : ""}`}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 font-display text-sm font-medium">
                    <Icon className="h-4 w-4 text-lime" aria-hidden />
                    <span>
                      {product[0]}
                      <span className="text-lime">.</span>
                      {product[1]}
                    </span>
                    <span className="ml-1 text-xs font-normal text-graphite">· demonstração conceitual</span>
                  </p>
                  <h3 id={`demo-${key}`} className="mt-6 text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.04] tracking-[-0.04em]">
                    {title}
                  </h3>
                  <p className="mt-5 leading-relaxed text-graphite">{text}</p>
                  <ul className="mt-7 space-y-2.5">
                    {points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm text-soft/80">
                        <span className="h-1.5 w-1.5 rotate-45 bg-lime" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Button href={href}>{cta}</Button>
                    <a href="#contato" className="text-sm text-soft/70 transition-colors hover:text-lime">
                      Quero algo assim na minha empresa
                    </a>
                  </div>
                </div>
                <div className="relative min-w-0 lg:col-span-7">
                  <div
                    aria-hidden
                    className="absolute -inset-6 -z-0 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgb(213_250_114/0.08),transparent_70%)]"
                  />
                  <div className="relative">
                    <Preview />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-10 flex max-w-3xl items-start gap-3 text-sm leading-relaxed text-graphite md:justify-center md:text-center">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-soft/60" aria-hidden />
            Modus.AI e Modus.Flow são demonstrações conceituais da capacidade da Modus: os dados são fictícios e nenhuma
            mensagem, contato ou integração real é acionada. Em cada projeto, a solução é desenvolvida sob medida.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
