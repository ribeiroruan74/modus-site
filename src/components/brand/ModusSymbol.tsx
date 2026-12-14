import type { SVGProps } from "react";

/**
 * Símbolo Modus: o "M" formado por dois blocos angulares.
 * Geometria vetorizada a partir do manual de identidade visual.
 * Se houver o arquivo vetorial original, substitua os paths abaixo.
 */
export const SYMBOL_PATHS = [
  "M0 50.6 L51 0 L68 0 L68 50.6 L58 50.6 L0 100 Z",
  "M68 50.6 L131 0 L160 0 L160 77 L133 100 L133 50.6 L124 50.6 L68 100 Z",
] as const;

export const SYMBOL_VIEWBOX = "0 0 160 100";

type Props = SVGProps<SVGSVGElement> & { title?: string };

export function ModusSymbol({ title, ...props }: Props) {
  return (
    <svg
      viewBox={SYMBOL_VIEWBOX}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {SYMBOL_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
