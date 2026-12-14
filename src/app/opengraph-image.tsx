import { ImageResponse } from "next/og";

export const alt = "Modus: Tecnologia para operar, atender e crescer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101110",
          padding: 80,
          color: "#F5F5F0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="80" height="50" viewBox="0 0 160 100">
            <path d="M0 50.6 L51 0 L68 0 L68 50.6 L58 50.6 L0 100 Z" fill="#D5FA72" />
            <path d="M68 50.6 L131 0 L160 0 L160 77 L133 100 L133 50.6 L124 50.6 L68 100 Z" fill="#D5FA72" />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -2, display: "flex" }}>
            modus<span style={{ color: "#D5FA72" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1, letterSpacing: -3, display: "flex", flexWrap: "wrap" }}>
            Tecnologia para&nbsp;<span style={{ color: "#D5FA72" }}>operar, atender</span>&nbsp;e&nbsp;
            <span style={{ color: "#D5FA72" }}>crescer.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 30, color: "#777C78" }}>Uma nova forma de fazer negócios.</div>
        </div>
      </div>
    ),
    size,
  );
}
