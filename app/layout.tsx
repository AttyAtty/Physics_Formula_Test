import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PhysiQ",
    template: "%s | PhysiQ",
  },
  description: "物理公式の確認・学習・小テスト作成ができる物理学習アプリ",
  applicationName: "PhysiQ",
  keywords: [
    "PhysiQ",
    "フィジキュー",
    "物理学習",
    "物理公式",
    "高校物理",
    "小テスト",
  ],
  creator: "PhysiQ",
  publisher: "PhysiQ",
  category: "education",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "PhysiQ",
    title: "PhysiQ（フィジキュー）｜物理学習アプリ",
    description: "物理公式の確認・学習・小テスト作成ができる物理学習アプリ",
  },
  twitter: {
    card: "summary_large_image",
    title: "PhysiQ（フィジキュー）｜物理学習アプリ",
    description: "物理公式の確認・学習・小テスト作成ができる物理学習アプリ",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/physiq-icon.png",
    shortcut: "/physiq-icon.png",
    apple: "/physiq-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
