import type { SVGProps } from "react";

/**
 * Edifício contemporâneo em vidro, preto e branco, desenhado em SVG.
 * Substitui uma fotografia com peso zero de rede e nitidez em qualquer tela.
 * Para usar uma foto real, troque este componente por <Image /> com a foto em /public.
 */

const W = 600;
const H = 760;
const CX = 318; // aresta da esquina
const TOP = 96;
const VPL = { x: -1100, y: 700 };
const VPR = { x: 1650, y: 700 };

function yOnLine(x: number, y0: number, vp: { x: number; y: number }) {
  // reta que passa por (CX, y0) e pelo ponto de fuga
  return y0 + ((vp.y - y0) * (x - CX)) / (vp.x - CX);
}

function floors(count: number, start: number, end: number) {
  const out: number[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    out.push(start + (end - start) * Math.pow(t, 0.92));
  }
  return out;
}

function columns(from: number, to: number, n: number, vpX: number) {
  // espaçamento que comprime em direção ao ponto de fuga
  const out: number[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const k = 1 - Math.pow(1 - t, 1.25);
    out.push(from + (to - from) * (vpX < CX ? k : k));
  }
  return out;
}

export function ArchitectureVisual(props: SVGProps<SVGSVGElement>) {
  const floorYs = floors(17, TOP, H + 40);
  const leftCols = columns(CX, -20, 9, VPL.x);
  const rightCols = columns(CX, W + 20, 7, VPR.x);
  const fmt = (n: number) => n.toFixed(1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
      <defs>
        <linearGradient id="av-sky" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#3a3c3a" />
          <stop offset="0.55" stopColor="#1d1e1d" />
          <stop offset="1" stopColor="#101110" />
        </linearGradient>
        <linearGradient id="av-left" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d918e" />
          <stop offset="0.35" stopColor="#3c3e3c" />
          <stop offset="0.7" stopColor="#1f201f" />
          <stop offset="1" stopColor="#121312" />
        </linearGradient>
        <linearGradient id="av-right" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2c2a" />
          <stop offset="0.5" stopColor="#171817" />
          <stop offset="1" stopColor="#0e0f0e" />
        </linearGradient>
        <linearGradient id="av-reflect" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5f5f0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f5f5f0" stopOpacity="0.22" />
          <stop offset="1" stopColor="#f5f5f0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="av-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#101110" stopOpacity="0" />
          <stop offset="1" stopColor="#101110" stopOpacity="0.95" />
        </linearGradient>
        <filter id="av-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.09 0" />
        </filter>
        <clipPath id="av-left-clip">
          <path d={`M${CX} ${TOP} L-20 ${fmt(yOnLine(-20, TOP, VPL))} L-20 ${H} L${CX} ${H} Z`} />
        </clipPath>
        <clipPath id="av-right-clip">
          <path d={`M${CX} ${TOP} L${W + 20} ${fmt(yOnLine(W + 20, TOP, VPR))} L${W + 20} ${H} L${CX} ${H} Z`} />
        </clipPath>
      </defs>

      <rect width={W} height={H} fill="url(#av-sky)" />

      {/* fachada esquerda (iluminada) */}
      <g clipPath="url(#av-left-clip)">
        <rect x={-20} y={0} width={CX + 20} height={H} fill="url(#av-left)" />
        {/* reflexos diagonais nos vidros */}
        <path d={`M40 ${H} L250 120 L330 120 L120 ${H} Z`} fill="url(#av-reflect)" opacity="0.7" />
        <path d={`M-60 520 L140 160 L175 160 L-25 520 Z`} fill="#f5f5f0" opacity="0.06" />
        {floorYs.map((y, i) => (
          <path
            key={`lf${i}`}
            d={`M${CX} ${fmt(y)} L-20 ${fmt(yOnLine(-20, y, VPL))}`}
            stroke="#0b0c0b"
            strokeWidth={i % 4 === 0 ? 3.2 : 1.6}
            opacity={0.85}
          />
        ))}
        {leftCols.map((x, i) => (
          <line key={`lc${i}`} x1={fmt(x)} y1={0} x2={fmt(x)} y2={H} stroke="#0b0c0b" strokeWidth={i === 0 ? 0 : 2.2} opacity={0.8} />
        ))}
        {leftCols.map((x, i) => (
          <line key={`lch${i}`} x1={fmt(x + 2)} y1={0} x2={fmt(x + 2)} y2={H} stroke="#f5f5f0" strokeWidth={0.6} opacity={0.12} />
        ))}
      </g>

      {/* fachada direita (sombra) */}
      <g clipPath="url(#av-right-clip)">
        <rect x={CX} y={0} width={W - CX + 20} height={H} fill="url(#av-right)" />
        <path d={`M${CX + 120} ${H} L${CX + 230} 150 L${CX + 262} 160 L${CX + 150} ${H} Z`} fill="#f5f5f0" opacity="0.05" />
        {floorYs.map((y, i) => (
          <path
            key={`rf${i}`}
            d={`M${CX} ${fmt(y)} L${W + 20} ${fmt(yOnLine(W + 20, y, VPR))}`}
            stroke="#060706"
            strokeWidth={i % 4 === 0 ? 3 : 1.4}
            opacity={0.9}
          />
        ))}
        {rightCols.map((x, i) => (
          <line key={`rc${i}`} x1={fmt(x)} y1={0} x2={fmt(x)} y2={H} stroke="#060706" strokeWidth={i === 0 ? 0 : 2} opacity={0.9} />
        ))}
      </g>

      {/* aresta da esquina */}
      <line x1={CX} y1={TOP} x2={CX} y2={H} stroke="#d9dbd7" strokeWidth={1.4} opacity={0.75} />
      <path d={`M${CX} ${TOP} L-20 ${fmt(yOnLine(-20, TOP, VPL))}`} stroke="#c9ccc8" strokeWidth={1.2} opacity={0.6} />
      <path d={`M${CX} ${TOP} L${W + 20} ${fmt(yOnLine(W + 20, TOP, VPR))}`} stroke="#5b5f5c" strokeWidth={1.2} opacity={0.6} />

      <rect width={W} height={H} fill="url(#av-fade)" />
      <rect width={W} height={H} filter="url(#av-grain)" />
    </svg>
  );
}
