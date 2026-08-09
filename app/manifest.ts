import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PhysiQ",
    short_name: "PhysiQ",
    description: "高校物理の公式確認・学習・小テスト作成ができる物理学習アプリ",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0B4FC4",
    theme_color: "#1E6BFF",
    orientation: "any",
    lang: "ja",
    categories: ["education"],
    icons: [
      {
        src: "/icons/physiq-icon-rounded-192-v4.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/physiq-icon-rounded-512-v4.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/physiq-maskable-512-v3.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
