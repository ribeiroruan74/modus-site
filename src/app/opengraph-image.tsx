import { ImageResponse } from "next/og";
import { MASCOT_BODY, MASCOT_EYES, MASCOT_VIEWBOX, WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/components/brand/marks";

export const alt = "MODUS SOLUTIONS — Tecnologia para negócios.";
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
            <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1, letterSpacing: -3, display: "flex", flexWrap: "wrap" }}>
              Uma nova forma de fazer&nbsp;<span style={{ color: "#D5FA72" }}>negócios.</span>
            </div>
            <div style={{ marginTop: 28, fontSize: 28, color: "#777C78" }}>Sites, inteligência artificial e automações.</div>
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
