import Link from "next/link";
import UnitChapterSelector from "@/components/UnitChapterSelector";
import { getChaptersByUnit, getUnitById } from "@/data/formulas";

type Props = {
  params: Promise<{ unitId: string }>;
};

export default async function UnitPage({ params }: Props) {
  const { unitId } = await params;
  const unit = getUnitById(unitId);
  const chapters = getChaptersByUnit(unitId);

  if (!unit) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="text-sm font-semibold text-teal-700">
            ホームへ戻る
          </Link>
          <h1 className="mt-6 text-3xl font-bold">単元が見つかりません</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="space-y-4">
          <Link href="/" className="text-sm font-semibold text-teal-700">
            ホームへ戻る
          </Link>
          <div>
            <p className="text-sm font-semibold text-slate-500">単元</p>
            <h1 className="mt-2 text-4xl font-bold">{unit.name}</h1>
          </div>
        </div>

        <section className="grid gap-4">
          <h2 className="text-xl font-semibold">章一覧</h2>
          {chapters.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {chapters.map((chapter) => (
                <Link
                  key={chapter.id}
                  href={`/chapter/${chapter.id}`}
                  className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-500 hover:shadow-md"
                >
                  <span className="font-semibold">{chapter.name}</span>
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
  );
}
