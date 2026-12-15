import { ImageResponse } from "next/og";
import { MASCOT_BODY, MASCOT_EYES, MASCOT_VIEWBOX, WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/components/brand/marks";

export const alt = "MODUS SOLUTIONS | Soluções Digitais, IA e Automação";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#101110", color: "#F5F5F0", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 720 }}>
          <svg width="200" height="45" viewBox={WORDMARK_VIEWBOX}>
            <path d={WORDMARK_LETTERS} fill="#F5F5F0" fillRule="evenodd" />
            <path d={WORDMARK_DOT} fill="#D5FA72" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5, display: "flex", flexWrap: "wrap" }}>
              Tecnologia que transforma a forma como empresas fazem&nbsp;<span style={{ color: "#D5FA72" }}>negócios.</span>
            </div>
            <div style={{ marginTop: 28, fontSize: 26, color: "#777C78" }}>Soluções digitais, inteligência artificial e automação.</div>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", background: "#D5FA72" }}>
          <svg width="300" height="289" viewBox={MASCOT_VIEWBOX}>
            <path d={MASCOT_BODY} fill="#101110" />
            {MASCOT_EYES.map((d) => (
              <path key={d} d={d} fill="#F5F5F0" />
            ))}
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
