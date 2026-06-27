import Link from "next/link";
import { units } from "@/data/formulas";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-teal-700">Physics Formula Quiz</p>
          <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">
            物理公式 小テストメーカー
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            単元と章を選んで、公式暗記用の小テストを作成・印刷できます。
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((unit) => (
            <Link
              key={unit.id}
              href={`/unit/${unit.id}`}
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md"
            >
              <span className="text-xl font-semibold">{unit.name}</span>
              <span className="mt-4 block text-sm text-slate-500 group-hover:text-teal-700">
                章一覧を見る
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
