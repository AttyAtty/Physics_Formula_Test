import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import BrandLogo from "@/components/BrandLogo";
import { units } from "@/data/formulas";

const unitMeta: Record<string, { symbol: string; color: string; note: string }> = {
  mechanics: { symbol: "F", color: "from-brand-blue to-brand-sky", note: "運動と力の基本" },
  thermodynamics: { symbol: "Q", color: "from-brand-sky to-brand-cyan", note: "熱とエネルギー" },
  waves: { symbol: "λ", color: "from-brand-blue to-brand-cyan", note: "波・音・光" },
  electromagnetism: { symbol: "E", color: "from-brand-navy to-brand-blue", note: "電気と磁気" },
  atomic: { symbol: "φ", color: "from-blue-700 to-brand-sky", note: "原子と量子" },
  all: { symbol: "Σ", color: "from-brand-navy to-slate-600", note: "まとめて復習" },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-brand-navy">
      <AppHeader />
      <main id="main-content">
        <section className="relative overflow-hidden border-b border-brand-soft bg-white px-5 py-16 sm:px-8 sm:py-24">
          <div className="hero-grid absolute inset-0 opacity-40" />
          <div className="hero-orb absolute -right-24 -top-20 h-80 w-80 rounded-full" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-brand-soft px-3 py-1.5 text-xs font-bold tracking-wider text-brand-blue">
                PhysiQ · 物理学習アプリ
              </p>
              <h1 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-brand-navy sm:text-6xl">
                公式を覚える。<br /><span className="gradient-text">その先へ。</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                高校物理の公式と現象を見やすく学び、小テストを作成・印刷できる学習アプリです。
              </p>
              <a href="#units" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
                学習をはじめる <span aria-hidden>→</span>
              </a>
            </div>
            <div className="brand-stage hidden lg:flex" aria-hidden="true">
              <BrandLogo compact />
              <div className="brand-stage-copy">
                <span>LEARN</span><span>UNDERSTAND</span><span>QUIZ</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="learning-flow-title" className="border-b border-brand-soft bg-blue-50/40 px-5 py-10 sm:px-8">
          <div className="mx-auto w-full max-w-6xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black tracking-[0.2em] text-brand-blue">HOW TO LEARN</p>
                <h2 id="learning-flow-title" className="mt-2 text-2xl font-black tracking-tight">3ステップで、理解を定着</h2>
              </div>
              <p className="text-sm text-slate-500">公式を眺めるだけで終わらない学習サイクル</p>
            </div>
            <ol className="mt-7 grid gap-3 md:grid-cols-3">
              {[
                { number: "01", title: "確認する", body: "学びたい単元と章を選び、必要な公式をすぐに確認。" },
                { number: "02", title: "理解する", body: "数式・説明・模式図を一緒に見て、公式の意味をつかむ。" },
                { number: "03", title: "確かめる", body: "範囲と形式を選んだクイズで、理解の定着をチェック。" },
              ].map((step) => (
                <li key={step.number} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-xs font-black text-brand-blue">{step.number}</span>
                  <h3 className="mt-4 text-lg font-black">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="units" className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-brand-blue">CHOOSE A FIELD</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">学びたい単元を選ぶ</h2>
            </div>
            <p className="text-sm text-slate-500">章ごとの公式解説と小テストを用意しています</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((unit) => (
            <Link
              key={unit.id}
              href={`/unit/${unit.id}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-sky hover:shadow-xl hover:shadow-slate-200/70"
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-xl font-black text-white shadow-md ${unitMeta[unit.id].color}`}>
                {unitMeta[unit.id].symbol}
              </span>
              <span className="mt-5 block text-xl font-black">{unit.name}</span>
              <span className="mt-1 block text-sm text-slate-500">{unitMeta[unit.id].note}</span>
              <span className="mt-5 flex items-center gap-2 text-sm font-bold text-brand-blue">章一覧を見る <span className="transition group-hover:translate-x-1">→</span></span>
            </Link>
          ))}
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
