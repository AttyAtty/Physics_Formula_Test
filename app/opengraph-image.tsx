import { ImageResponse } from "next/og";

export const alt = "PhysiQ（フィジキュー）物理学習アプリ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "72px 92px", background: "linear-gradient(135deg, #FFFFFF 0%, #E6F3FF 100%)", color: "#0B1D3A", position: "relative" }}>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 690 }}>
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 96, fontWeight: 900, letterSpacing: -5 }}>
          Physi<span style={{ color: "#1E6BFF" }}>Q</span>
        </div>
        <div style={{ marginTop: 12, fontSize: 28, fontWeight: 700 }}>フィジキュー · 物理学習アプリ</div>
        <div style={{ marginTop: 38, fontSize: 36, fontWeight: 800, lineHeight: 1.45 }}>物理を学ぶ。理解がつながる。</div>
        <div style={{ marginTop: 16, color: "#52647D", fontSize: 22 }}>公式と模式図で学び、クイズで確かめよう。</div>
      </div>
      <div style={{ width: 300, height: 300, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 76, background: "#E6F3FF", position: "relative" }}>
        <div style={{ width: 190, height: 190, display: "flex", alignItems: "center", justifyContent: "center", border: "38px solid #1E6BFF", borderRadius: "50%", position: "relative" }}>
          <div style={{ width: 76, height: 98, display: "flex", flexDirection: "column", gap: 13, borderRadius: 10, background: "#FFFFFF", padding: 17 }}>
            <span style={{ width: 40, height: 7, background: "#27A4FF" }} />
            <span style={{ width: 40, height: 7, background: "#1E6BFF" }} />
            <span style={{ width: 28, height: 7, background: "#27A4FF" }} />
          </div>
          <span style={{ position: "absolute", right: -63, bottom: -47, width: 72, height: 34, borderRadius: 20, background: "#27A4FF", transform: "rotate(45deg)" }} />
        </div>
        <span style={{ position: "absolute", left: 18, bottom: 82, width: 24, height: 24, borderRadius: "50%", background: "#00C2B8" }} />
      </div>
    </div>,
    size,
  );
}
