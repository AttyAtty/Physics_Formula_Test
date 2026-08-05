import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import { units } from "@/data/formulas";

const unitMeta: Record<string, { symbol: string; color: string; note: string }> = {
  mechanics: { symbol: "F", color: "from-brand-blue to-brand-sky", note: "運動と力の基本" },
  thermodynamics: { symbol: "Q", color: "from-brand-sky to-brand-cyan", note: "熱とエネルギー" },
  waves: { symbol: "λ", color: "from-brand-blue to-brand-cyan", note: "波・音・光" },
  electromagnetism: { symbol: "E", color: "from-brand-navy to-brand-blue", note: "電気と磁気" },
  atomic: { symbol: "φ", color: "from-blue-700 to-brand-sky", note: "原子と量子" },
  all: { symbol: "Σ", color: "from-brand-navy to-slate-600", note: "全範囲から小テスト" },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-brand-navy">
      <AppHeader />
      <main id="main-content">
        <section id="units" aria-labelledby="units-title" className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black tracking-[0.18em] text-brand-blue">PHYSICS FORMULAS</p>
              <h1 id="units-title" className="mt-1.5 text-2xl font-black tracking-tight sm:text-3xl">単元を選ぶ</h1>
            </div>
            <p className="text-sm text-slate-500">公式を見る・小テストを作る</p>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {units.map((unit) => (
            <Link
              key={unit.id}
              href={`/unit/${unit.id}`}
              aria-label={`${unit.name}を開く`}
              className={`group relative flex min-h-44 flex-col overflow-hidden rounded-2xl border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-sky hover:shadow-md sm:p-6 ${
                unit.id === "all"
                  ? "border-blue-200 bg-brand-soft/45"
                  : "border-slate-200 bg-white"
              }`}
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-xl font-black text-white shadow-md ${unitMeta[unit.id].color}`}>
                {unitMeta[unit.id].symbol}
              </span>
              <span className="mt-4 block text-xl font-black">{unit.name}</span>
              <span className="mt-1 block text-sm text-slate-500">{unitMeta[unit.id].note}</span>
              <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold text-brand-blue">
                {unit.id === "all" ? "範囲を選ぶ" : "章を見る"}
                <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
