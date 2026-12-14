import type { SVGProps } from "react";
import { MASCOT_BODY, MASCOT_EYES, MASCOT_VIEWBOX } from "./marks";

type Props = SVGProps<SVGSVGElement> & { title?: string; eyeColor?: string };

/** Mascote Modus (versão estática). A cor do corpo segue `currentColor`. */
export function Mascot({ title, eyeColor = "#F5F5F0", ...props }: Props) {
  return (
    <svg
      viewBox={MASCOT_VIEWBOX}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={MASCOT_BODY} fill="currentColor" />
      {MASCOT_EYES.map((d) => (
        <path key={d} d={d} fill={eyeColor} />
      ))}
    </svg>
  );
}
