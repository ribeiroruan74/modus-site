import { ModusSymbol } from "./ModusSymbol";

type Props = {
  className?: string;
  /** Tamanho base do wordmark em px */
  size?: number;
  symbolOnly?: boolean;
};

/** Assinatura Modus: símbolo + wordmark "modus." */
export function Logo({ className = "", size = 26, symbolOnly = false }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-[0.3em] font-display font-bold leading-none tracking-[-0.04em] text-soft ${className}`}
      style={{ fontSize: size }}
    >
      <ModusSymbol className="h-[0.78em] w-auto text-lime" />
      {symbolOnly ? (
        <span className="sr-only">Modus</span>
      ) : (
        <span className="-mt-[0.12em]">
          modus<span className="text-lime">.</span>
        </span>
      )}
    </span>
  );
}
