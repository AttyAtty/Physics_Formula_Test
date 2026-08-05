import Link from "next/link";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";

export default function OfflinePage() {
  return (
    <div className="flex min-h-svh flex-col bg-white text-brand-navy">
      <AppHeader />
      <main id="main-content" className="mx-auto flex w-full max-w-3xl flex-1 items-center px-5 py-12 sm:px-8">
        <section className="w-full rounded-2xl border border-blue-100 bg-brand-soft/40 p-7 text-center shadow-sm sm:p-10">
          <p className="text-xs font-black tracking-[0.18em] text-brand-blue">OFFLINE</p>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">インターネットに接続できません</h1>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
            接続を確認してから、もう一度お試しください。以前に開いたページは利用できる場合があります。
          </p>
          <Link href="/" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
            ホームへ戻る
          </Link>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
