import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 42, background: "#E6F3FF", position: "relative" }}>
      <div style={{ width: 116, height: 116, display: "flex", alignItems: "center", justifyContent: "center", border: "22px solid #1E6BFF", borderRadius: "50%", position: "relative" }}>
        <div style={{ width: 48, height: 62, display: "flex", flexDirection: "column", gap: 8, borderRadius: 8, background: "white", padding: 11 }}>
          <span style={{ width: 25, height: 5, background: "#38bdf8" }} /><span style={{ width: 25, height: 5, background: "#60a5fa" }} /><span style={{ width: 18, height: 5, background: "#38bdf8" }} />
        </div>
        <span style={{ position: "absolute", width: 48, height: 22, right: -38, bottom: -26, borderRadius: 12, background: "#27A4FF", transform: "rotate(45deg)" }} />
      </div>
      <span style={{ position: "absolute", left: 13, top: 105, width: 14, height: 14, borderRadius: "50%", background: "#00C2B8" }} />
    </div>,
    size,
  );
}
