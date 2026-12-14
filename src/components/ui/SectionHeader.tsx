import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
};

/** Cabeçalho editorial de seção: índice + rótulo + título + introdução. */
export function SectionHeader({ index, label, title, intro, className = "" }: Props) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:gap-10 ${className}`}>
      <Reveal className="lg:col-span-3">
        <p className="eyebrow flex items-center gap-3">
          <span className="inline-block h-3 w-[3px] bg-lime" aria-hidden />
          <span className="text-soft/80">{index}</span>
          <span>{label}</span>
        </p>
      </Reveal>
      <div className="lg:col-span-9">
        <Reveal delay={0.05}>
          <h2 className="max-w-[18ch] text-[clamp(2rem,5.2vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            {title}
          </h2>
        </Reveal>
        {intro ? (
          <Reveal delay={0.12}>
            <div className="mt-6 max-w-[46ch] text-base leading-relaxed text-graphite md:text-lg">{intro}</div>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
