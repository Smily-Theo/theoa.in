import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.personal.name} — ${portfolio.personal.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0B",
          color: "#F3F3F0",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#91B5A5",
          }}
        >
          <span>{portfolio.personal.eyebrow}</span>
          <span style={{ color: "#929292" }}>Dindigul, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "#F3F3F0",
            }}
          >
            {portfolio.personal.heroTitle}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#929292",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Full-Stack Developer · AI Solutions Builder · Founder, InviteKart
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
            fontSize: 20,
            color: "#929292",
          }}
        >
          <span>{portfolio.personal.college}</span>
          <span style={{ color: "#91B5A5" }}>{portfolio.personal.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
