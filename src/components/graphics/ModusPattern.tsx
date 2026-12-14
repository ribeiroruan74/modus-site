import type { SVGProps } from "react";

/**
 * Padrão gráfico da marca: módulos angulares em contorno,
 * com preenchimentos pontuais em verde-limão (conforme manual).
 */
const UNIT = 100;

function Module({ x, filled }: { x: number; filled?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d="M0 60 L50 10 L100 10 L100 60 L50 60 L0 110"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 60 L0 110"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      {filled ? <path d="M8 110 L50 68 L92 68 L50 110 Z" fill="var(--color-lime)" /> : null}
    </g>
  );
}

export function ModusPattern({
  count = 5,
  filled = [0, 2],
  ...props
}: SVGProps<SVGSVGElement> & { count?: number; filled?: number[] }) {
  return (
    <svg viewBox={`0 0 ${count * UNIT + 1} 120`} fill="none" aria-hidden {...props}>
      {Array.from({ length: count }, (_, i) => (
        <Module key={i} x={i * UNIT} filled={filled.includes(i)} />
      ))}
    </svg>
  );
}
