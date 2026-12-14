import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cases, type CaseItem } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ModusSymbol } from "@/components/brand/ModusSymbol";

function DeviceFrame({ item }: { item?: CaseItem }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-carbon">
      <div className="flex h-7 items-center gap-1.5 border-b border-line px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
        <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
        <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
      </div>
      <div className="relative h-[calc(100%-1.75rem)]">
        {item?.image ? (
          <Image
            src={item.image}
            alt={item.imageAlt ?? `Projeto ${item.name}`}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="diagonal-hatch flex h-full items-center justify-center">
            <ModusSymbol className="h-10 w-auto text-soft/10 transition-colors duration-700 group-hover:text-lime/40" />
          </div>
        )}
      </div>
    </div>
  );
}

function CaseCard({ item, index }: { item?: CaseItem; index: number }) {
  const placeholder = !item;
  return (
    <Reveal as="article" delay={(index % 2) * 0.1} className="group">
      <DeviceFrame item={item} />
      <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">{placeholder ? `Case 0${index + 1}` : item.category}</p>
          <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em]">
            {placeholder ? "Projeto em documentação" : item.name}
          </h3>
          <p className="mt-3 max-w-[48ch] leading-relaxed text-graphite">
            {placeholder
              ? "Espaço reservado para um projeto real da Modus, com contexto, desafio e solução implementada."
              : item.description}
          </p>
          {!placeholder ? (
            <p className="mt-4 text-sm text-soft/80">
              <span className="text-graphite">Solução: </span>
              {item.solution}
            </p>
          ) : null}
        </div>
        {!placeholder && item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center border border-line-strong transition-colors hover:border-lime hover:text-lime"
            aria-label={`Ver o projeto ${item.name}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

export function Cases() {
  const hasCases = cases.length > 0;
  const slots: (CaseItem | undefined)[] = hasCases ? cases : [undefined, undefined];

  return (
    <section id="cases" className="relative border-t border-line py-24 md:py-36" aria-labelledby="cases-title">
      <div className="container-x">
        <SectionHeader
          index="05"
          label="Cases"
          title={
            <span id="cases-title">
              Projetos que mostram <span className="text-graphite">como trabalhamos.</span>
            </span>
          }
          intro={
            hasCases
              ? "Uma seleção de projetos desenvolvidos pela Modus."
              : "Nossos primeiros cases estão sendo documentados e serão publicados aqui em breve."
          }
        />
        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 lg:grid-cols-2">
          {slots.map((item, i) => (
            <CaseCard key={item?.name ?? `slot-${i}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
