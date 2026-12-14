"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

type Segment = { text: string; className?: string };

type Props = {
  /** Texto simples ou segmentos com estilos próprios (ex.: uma palavra em destaque). */
  text: string | Segment[];
  as?: ElementType;
  className?: string;
  /** Atraso inicial em segundos. */
  delay?: number;
  stagger?: number;
  /** "mount" anima ao carregar (hero); "view" anima ao entrar na tela. */
  trigger?: "mount" | "view";
  id?: string;
};

/**
 * Revela um título palavra por palavra, cada uma subindo de dentro de uma máscara.
 * O texto continua no DOM como texto real (bom para SEO e leitores de tela).
 */
export function SplitWords({ text, as: Tag = "h2", className = "", delay = 0, stagger = 0.06, trigger = "view", id }: Props) {
  const reduced = useReducedMotion();
  const segments: Segment[] = typeof text === "string" ? [{ text }] : text;
  const words = segments.flatMap((s) =>
    s.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, className: s.className })),
  );
  const hidden = reduced ? { opacity: 0 } : { y: "105%", opacity: 0 };
  const shown = reduced ? { opacity: 1 } : { y: "0%", opacity: 1 };

  return (
    <Tag className={className} id={id}>
      {words.map(({ w, className: wc }, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-top [margin-bottom:-0.08em]">
          <motion.span
            className={`inline-block will-change-transform ${wc ?? ""}`}
            initial={hidden}
            {...(trigger === "mount"
              ? { animate: shown }
              : { whileInView: shown, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
            transition={{ duration: reduced ? 0.3 : 0.95, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
