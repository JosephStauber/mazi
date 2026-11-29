import { ImageResponse } from "next/og";

// Link-preview card for every page (Open Graph + Twitter fall back to it).
// CSS variables don't exist in the image renderer, so the light-theme values
// from app/globals.css are repeated here. Per docs/DESIGN.md: no coloured or
// italic headline words; the accent appears only in the wordmark's dot.
const paper = "#faf6ef";
const ink = "#1f1b16";
const muted = "#7a7164";
const border = "#e4dccd";
const accent = "#e8552d";

export const alt =
  "Mazi — Closer to the people who matter. Catch up with your friends and family in five minutes, then get back to your life.";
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
          padding: 80,
          background: paper,
          color: ink,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700, fontFamily: "serif" }}>
          mazi<span style={{ color: accent }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, fontWeight: 700, letterSpacing: -3 }}>
            Closer to the people
          </div>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, fontWeight: 700, letterSpacing: -3 }}>
            who matter.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            paddingTop: 32,
            borderTop: `2px solid ${border}`,
            fontSize: 30,
            color: muted,
          }}
        >
          Friends and family · No ads · Your data never shared or sold
        </div>
      </div>
    ),
    size,
  );
}
