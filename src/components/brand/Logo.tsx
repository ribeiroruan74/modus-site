import { Mascot } from "./Mascot";
import { WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "./marks";

type Props = {
  className?: string;
  /** Tamanho base em px (altura aproximada do conjunto) */
  size?: number;
  symbolOnly?: boolean;
};

/** Assinatura Modus: mascote em selo lime + wordmark "modus." */
export function Logo({ className = "", size = 26, symbolOnly = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-[0.42em] leading-none text-soft ${className}`} style={{ fontSize: size }}>
      <span className="flex h-[1.3em] w-[1.3em] shrink-0 items-center justify-center rounded-[30%] bg-lime text-carbon">
        <Mascot className="h-[0.86em] w-auto translate-y-[0.02em]" eyeColor="#F5F5F0" />
      </span>
      {symbolOnly ? (
        <span className="sr-only">Modus</span>
      ) : (
        <svg viewBox={WORDMARK_VIEWBOX} className="h-[0.86em] w-auto" role="img" aria-label="modus.">
          <path d={WORDMARK_LETTERS} fill="currentColor" fillRule="evenodd" />
          <path d={WORDMARK_DOT} className="fill-lime" />
        </svg>
      )}
    </span>
  );
}
