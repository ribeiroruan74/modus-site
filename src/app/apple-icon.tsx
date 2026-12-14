import { ImageResponse } from "next/og";
import { MASCOT_BODY, MASCOT_EYES, MASCOT_VIEWBOX } from "@/components/brand/marks";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D5FA72" }}>
        <svg width="118" height="114" viewBox={MASCOT_VIEWBOX}>
          <path d={MASCOT_BODY} fill="#101110" />
          {MASCOT_EYES.map((d) => (
            <path key={d} d={d} fill="#F5F5F0" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
