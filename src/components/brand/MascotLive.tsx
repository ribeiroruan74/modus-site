"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { MASCOT_BODY, MASCOT_EYES, MASCOT_VIEWBOX } from "./marks";

type Props = {
  className?: string;
  /** Deslocamento máximo dos olhos, em unidades do viewBox. */
  range?: number;
  eyeColor?: string;
  title?: string;
};

/**
 * Mascote interativo: os olhos acompanham o cursor (ou o foco) e piscam de vez
 * em quando. Sem cursor (toque) ou com movimento reduzido, permanece estático.
 */
export function MascotLive({ className, range = 26, eyeColor = "#F5F5F0", title = "Mascote da Modus" }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 140, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width * 0.62);
        const dy = e.clientY - (r.top + r.height * 0.36);
        const dist = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, dist / 420);
        x.set((dx / dist) * range * k);
        y.set((dy / dist) * range * 0.8 * k);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [range, reduced, x, y]);

  return (
    <svg ref={ref} viewBox={MASCOT_VIEWBOX} role="img" className={className}>
      <title>{title}</title>
      <path d={MASCOT_BODY} fill="currentColor" />
      <motion.g style={{ x: sx, y: sy }}>
        {MASCOT_EYES.map((d) => (
          <motion.path
            key={d}
            d={d}
            fill={eyeColor}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 5.2, times: [0, 0.9, 0.93, 0.96, 1], repeat: Infinity, repeatDelay: 1.4 }}
          />
        ))}
      </motion.g>
    </svg>
  );
}
