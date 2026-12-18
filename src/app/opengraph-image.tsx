import { ImageResponse } from "next/og";

export const alt = "Himansu Naik, iOS developer for health and longevity apps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#050505 55%,#0a6cff)", color: "white" }}>
        <div style={{ fontSize: 30, color: "#8fbaff" }}>Himansu Naik</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.08, marginTop: 20, maxWidth: 980 }}>Simple iPhone apps for a longer, healthier life.</div>
        <div style={{ fontSize: 30, marginTop: 28, opacity: 0.75 }}>iOS developer · Bhubaneswar, India</div>
      </div>
    ),
    size
  );
}
