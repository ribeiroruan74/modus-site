import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SplitWords } from "./SplitWords";

type Props = {
  index: string;
  label: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  align?: "split" | "stack";
  id?: string;
};

/** Cabeçalho editorial de seção: índice + rótulo + título revelado por palavra. */
export function SectionHeader({ index, label, title, intro, className = "", align = "split", id }: Props) {
  return (
    <div className={`grid grid-cols-1 gap-6 lg:gap-10 ${align === "split" ? "lg:grid-cols-12" : ""} ${className}`}>
      <Reveal className={align === "split" ? "lg:col-span-3 lg:pt-3" : ""}>
        <p className="eyebrow flex items-center gap-3">
          <span className="font-mono text-lime">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          <span>{label}</span>
        </p>
      </Reveal>
      <div className={align === "split" ? "lg:col-span-9" : ""}>
        <SplitWords
          id={id}
          text={title}
          className="max-w-[20ch] text-[clamp(2.1rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em]"
        />
        {intro ? (
          <Reveal delay={0.15}>
            <div className="mt-6 max-w-[52ch] text-base leading-relaxed text-graphite md:text-lg">{intro}</div>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
