import Link from "next/link";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import UnitChapterSelector from "@/components/UnitChapterSelector";
import { getChaptersByUnit, getUnitById } from "@/data/formulas";

type Props = {
  params: Promise<{ unitId: string }>;
};

const unitDescriptions: Record<string, string> = {
  mechanics: "物体の運動と力、エネルギー、運動量など、物理の土台となる考え方を学びます。",
  thermodynamics: "熱と温度、気体の状態変化、エネルギーの移り変わりを学びます。",
  waves: "波の性質から音・光まで、振動が伝わるしくみと現象を学びます。",
  electromagnetism: "電場・電流・磁場と、それらが互いに関わる現象を学びます。",
  atomic: "光と物質の粒子性、原子・原子核の性質とエネルギーを学びます。",
  all: "高校物理の全単元から章を選び、分野を横断して復習できます。",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { unitId } = await params;
  const unit = getUnitById(unitId);
  return {
    title: unit ? `${unit.name}を学ぶ` : "単元が見つかりません",
    description: unit
      ? `${unit.name}の公式と模式図を学び、クイズで理解を確認できます。`
      : "指定された単元は見つかりませんでした。",
  };
}

export default async function UnitPage({ params }: Props) {
  const { unitId } = await params;
  const unit = getUnitById(unitId);
  const chapters = getChaptersByUnit(unitId);

  if (!unit) {
    return (
      <main className="min-h-screen bg-white px-6 py-10 text-brand-navy">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="text-sm font-semibold text-brand-blue">
            ホームへ戻る
          </Link>
          <h1 className="mt-6 text-3xl font-bold">単元が見つかりません</h1>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-white text-brand-navy">
      <AppHeader />
      <main id="main-content" className="px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue transition hover:text-blue-700">
            ← ホームへ戻る
          </Link>
          <div className="rounded-3xl border border-blue-200 bg-brand-soft px-7 py-9 sm:px-10">
            <p className="text-xs font-black tracking-[0.2em] text-brand-blue">PhysiQ LEARNING FIELD</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-brand-navy sm:text-5xl">{unit.name}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">{unitDescriptions[unit.id]}</p>
          </div>
        </div>

        <section className="grid gap-4">
          <h2 className="text-2xl font-black tracking-tight">章から学ぶ</h2>
          {chapters.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {chapters.map((chapter) => (
                <Link
                  key={chapter.id}
                  href={`/chapter/${chapter.id}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand-sky hover:shadow-lg"
                >
                  <span className="font-bold group-hover:text-brand-blue">{chapter.name}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">
                    {chapter.description}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-slate-600">
              この単元の章データは準備中です。
            </p>
          )}
        </section>

        <UnitChapterSelector chapters={chapters} unitId={unit.id} />
      </div>
      </main>
      <AppFooter />
    </div>
  );
}
