import Link from "next/link";
import ChapterIllustration from "@/components/ChapterIllustration";
import FormulaMath from "@/components/FormulaMath";
import { getChapterById, getFormulasByChapter, getUnitById } from "@/data/formulas";

type Props = {
  params: Promise<{ chapterId: string }>;
};

export default async function ChapterPage({ params }: Props) {
  const { chapterId } = await params;
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="text-sm font-semibold text-teal-700">
            ホームへ戻る
          </Link>
          <h1 className="mt-6 text-3xl font-bold">章が見つかりません</h1>
        </div>
      </main>
    );
  }

  const unit = getUnitById(chapter.unitId);
  const chapterFormulas = getFormulasByChapter(chapter.id);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-teal-700">
            <Link href="/">ホームへ戻る</Link>
            <Link href={`/unit/${chapter.unitId}`}>{unit?.name ?? "単元"}へ戻る</Link>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">章</p>
            <h1 className="mt-2 text-4xl font-bold">{chapter.name}</h1>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              {chapter.description}
            </p>
          </div>
        </div>

        <ChapterIllustration chapterId={chapter.id} />

        <section className="grid gap-4">
          {chapterFormulas.map((formula) => (
            <article
              key={formula.id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold">{formula.name}</h2>
              <FormulaMath
                math={formula.formula}
                className="mt-3 overflow-x-auto rounded-md bg-slate-100 px-4 py-3 text-lg"
              />
              <p className="mt-3 leading-7 text-slate-600">{formula.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
