import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PhysiQ（フィジキュー）｜物理学習アプリ",
    short_name: "PhysiQ",
    description: "物理公式の確認・学習・小テスト作成ができる物理学習アプリ",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#1E6BFF",
    orientation: "any",
    lang: "ja",
    categories: ["education"],
    icons: [
      {
        src: "/physiq-icon.png",
        sizes: "1254x1254",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
