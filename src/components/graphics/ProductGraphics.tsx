"use client";

import { motion } from "framer-motion";
import type { ProductKey } from "@/content/home";

/**
 * Ilustrações lineares próprias de cada produto.
 * Todas usam o mesmo vocabulário: linhas finas, ângulos de 45° e acentos em verde-limão.
 * `active` anima a peça quando o card recebe hover/foco.
 */

const stroke = "rgb(245 245 240 / 0.22)";
const lime = "var(--color-lime)";
const ease = [0.16, 1, 0.3, 1] as const;

function WebGraphic({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 360 220" className="h-full w-full" fill="none" aria-hidden>
      {/* janela de navegador */}
      <rect x="20.5" y="20.5" width="250" height="170" stroke={stroke} />
      <line x1="20" y1="44.5" x2="270" y2="44.5" stroke={stroke} />
      <circle cx="34" cy="32.5" r="3" fill={stroke} />
      <circle cx="46" cy="32.5" r="3" fill={stroke} />
      <motion.rect
        x="38"
        y="64"
        height="10"
        fill="#f5f5f0"
        initial={false}
        animate={{ width: active ? 150 : 110 }}
        transition={{ duration: 0.7, ease }}
      />
      <rect x="38" y="82" width="90" height="10" fill="rgb(245 245 240 / 0.5)" />
      <rect x="38" y="104" width="120" height="3" fill={stroke} />
      <rect x="38" y="112" width="100" height="3" fill={stroke} />
      <motion.rect
        x="38"
        y="128"
        width="52"
        height="14"
        fill={lime}
        initial={false}
        animate={{ opacity: active ? 1 : 0.85 }}
      />
      <rect x="178.5" y="64.5" width="76" height="110" stroke={stroke} className="diagonal-hatch" />
      <path d="M178 140 L216 102 L254 102" stroke={stroke} />
      {/* dispositivo móvel sobreposto */}
      <motion.g initial={false} animate={{ y: active ? -8 : 0 }} transition={{ duration: 0.7, ease }}>
        <rect x="262.5" y="80.5" width="76" height="128" fill="#151615" stroke="rgb(245 245 240 / 0.4)" />
        <rect x="274" y="96" width="44" height="6" fill="#f5f5f0" />
        <rect x="274" y="108" width="30" height="6" fill="rgb(245 245 240 / 0.5)" />
        <rect x="274.5" y="124.5" width="52" height="44" stroke={stroke} className="diagonal-hatch" />
        <rect x="274" y="178" width="26" height="9" fill={lime} />
      </motion.g>
    </svg>
  );
}

function CareGraphic({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fill="none" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M60 ${120 - i * 26} L160 ${70 - i * 26} L260 ${120 - i * 26} L160 ${170 - i * 26} Z`}
          stroke={i === 2 ? lime : stroke}
          fill={i === 2 ? "rgb(213 250 114 / 0.06)" : "#151615"}
          initial={false}
          animate={{ y: active ? -i * 8 : 0 }}
          transition={{ duration: 0.7, ease }}
        />
      ))}
      <motion.path
        d="M20 186 L110 186 L124 176 L138 194 L152 170 L166 186 L300 186"
        stroke={lime}
        strokeWidth={1.2}
        initial={{ pathLength: 0.35 }}
        animate={{ pathLength: active ? 1 : 0.35 }}
        transition={{ duration: 1.2, ease }}
      />
    </svg>
  );
}

function AiGraphic({ active }: { active: boolean }) {
  const bubbles = [
    { x: 20, y: 30, w: 150, side: "l" },
    { x: 130, y: 78, w: 170, side: "r" },
    { x: 20, y: 126, w: 120, side: "l" },
  ];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fill="none" aria-hidden>
      {bubbles.map((b, i) => (
        <motion.g
          key={i}
          initial={false}
          animate={{ opacity: active || i < 2 ? 1 : 0.35, x: active ? 0 : b.side === "l" ? -4 : 4 }}
          transition={{ duration: 0.6, ease, delay: active ? i * 0.12 : 0 }}
        >
          <path
            d={
              b.side === "l"
                ? `M${b.x + 0.5} ${b.y + 0.5} h${b.w} v32 h-${b.w - 12} l-12 12 Z`
                : `M${b.x + 0.5} ${b.y + 0.5} h${b.w} v44 l-12 -12 h-${b.w - 12} Z`
            }
            stroke={b.side === "r" ? lime : stroke}
            fill={b.side === "r" ? "rgb(213 250 114 / 0.05)" : "#151615"}
          />
          <rect x={b.x + 12} y={b.y + 12} width={b.w * 0.55} height="3" fill={b.side === "r" ? lime : stroke} />
          <rect x={b.x + 12} y={b.y + 20} width={b.w * 0.35} height="3" fill={stroke} />
        </motion.g>
      ))}
      <g transform="translate(200 150)">
        {[0, 1, 2].map((i) => (
          <motion.rect
            key={i}
            x={i * 12}
            y={10}
            width="6"
            height="6"
            fill={lime}
            animate={active ? { opacity: [0.2, 1, 0.2] } : { opacity: 0.3 }}
            transition={active ? { duration: 1.2, repeat: Infinity, delay: i * 0.18 } : { duration: 0.3 }}
          />
        ))}
      </g>
    </svg>
  );
}

function FlowGraphic({ active }: { active: boolean }) {
  const nodes = [
    { x: 30, y: 40 },
    { x: 30, y: 150 },
    { x: 150, y: 95 },
    { x: 270, y: 40 },
    { x: 270, y: 150 },
  ];
  const edges = [
    "M54 52 L100 52 L130 82 L150 95",
    "M54 162 L100 162 L130 120 L150 108",
    "M190 95 L220 95 L245 60 L270 52",
    "M190 108 L220 108 L245 150 L270 162",
  ];
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fill="none" aria-hidden>
      {edges.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={stroke} />
          <motion.path
            d={d}
            stroke={lime}
            strokeWidth={1.3}
            initial={false}
            animate={{ pathLength: active ? 1 : 0 }}
            transition={{ duration: 0.8, ease, delay: active ? (i < 2 ? 0 : 0.5) : 0 }}
          />
        </g>
      ))}
      {nodes.map((n, i) => (
        <rect
          key={i}
          x={n.x - (i === 2 ? 0 : 0) + 0.5}
          y={n.y + 0.5}
          width={i === 2 ? 40 : 24}
          height={24}
          stroke={i === 2 ? lime : "rgb(245 245 240 / 0.4)"}
          fill={i === 2 ? "rgb(213 250 114 / 0.08)" : "#151615"}
        />
      ))}
    </svg>
  );
}

function HubGraphic({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fill="none" aria-hidden>
      {[0, 1, 2, 3].map((i) => {
        const x = 40 + (i % 2) * 130;
        const y = 20 + Math.floor(i / 2) * 90;
        return (
          <motion.rect
            key={i}
            x={x + 0.5}
            y={y + 0.5}
            width="110"
            height="72"
            stroke={i === 0 ? lime : stroke}
            strokeDasharray={i === 0 ? undefined : "4 5"}
            fill={i === 0 ? "rgb(213 250 114 / 0.05)" : "transparent"}
            initial={false}
            animate={{ opacity: active ? 1 : i === 0 ? 1 : 0.6 }}
            transition={{ duration: 0.5, delay: active ? i * 0.1 : 0 }}
          />
        );
      })}
    </svg>
  );
}

export function ProductGraphic({ product, active }: { product: ProductKey; active: boolean }) {
  switch (product) {
    case "web":
      return <WebGraphic active={active} />;
    case "care":
      return <CareGraphic active={active} />;
    case "ai":
      return <AiGraphic active={active} />;
    case "flow":
      return <FlowGraphic active={active} />;
    case "hub":
      return <HubGraphic active={active} />;
  }
}
