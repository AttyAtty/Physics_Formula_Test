import BrandLogo from "@/components/BrandLogo";
import Link from "next/link";

export default function AppHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <a href="#main-content" className="skip-link">本文へ移動</a>
      <div className="mx-auto flex h-[76px] w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <BrandLogo />
        <nav aria-label="メインナビゲーション" className="hidden items-center gap-1 sm:flex">
          <Link href="/#learning-flow-title" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-600 transition hover:bg-brand-soft hover:text-brand-blue">
            使い方
          </Link>
          <Link href="/#units" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-600 transition hover:bg-brand-soft hover:text-brand-blue">
            単元から学ぶ
          </Link>
        </nav>
      </div>
    </header>
  );
}
