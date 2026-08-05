import type { Metadata, Viewport } from "next";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import "katex/dist/katex.min.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "高校物理の公式確認・学習・小テスト作成ができる物理学習アプリ";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1E6BFF",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PhysiQ",
    template: "%s | PhysiQ",
  },
  description,
  applicationName: "PhysiQ",
  appleWebApp: {
    capable: true,
    title: "PhysiQ",
    statusBarStyle: "default",
  },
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
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "PhysiQ（フィジキュー）｜物理学習アプリ",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icons/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/icons/favicon-48.png",
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
