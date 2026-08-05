import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18, background: "#E6F3FF", position: "relative" }}>
      <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", border: "8px solid #1E6BFF", borderRadius: "50%", position: "relative" }}>
        <div style={{ width: 16, height: 21, display: "flex", flexDirection: "column", gap: 3, borderRadius: 3, background: "white", padding: 4 }}>
          <span style={{ width: 8, height: 2, background: "#38bdf8" }} /><span style={{ width: 8, height: 2, background: "#60a5fa" }} /><span style={{ width: 6, height: 2, background: "#38bdf8" }} />
        </div>
        <span style={{ position: "absolute", width: 16, height: 8, right: -13, bottom: -9, borderRadius: 8, background: "#27A4FF", transform: "rotate(45deg)" }} />
      </div>
      <span style={{ position: "absolute", left: 4, top: 35, width: 5, height: 5, borderRadius: "50%", background: "#00C2B8" }} />
    </div>,
    size,
  );
}
