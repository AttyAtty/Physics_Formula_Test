import Link from "next/link";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import ChapterIllustration from "@/components/ChapterIllustration";
import FormulaMath from "@/components/FormulaMath";
import { getChapterById, getFormulasByChapter, getUnitById } from "@/data/formulas";

type Props = {
  params: Promise<{ chapterId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapterId } = await params;
  const chapter = getChapterById(chapterId);
  return {
    title: chapter ? chapter.name : "章が見つかりません",
    description: chapter?.description ?? "指定された章は見つかりませんでした。",
  };
}

export default async function ChapterPage({ params }: Props) {
  const { chapterId } = await params;
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return (
      <main className="min-h-screen bg-white px-6 py-10 text-brand-navy">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="text-sm font-semibold text-brand-blue">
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
    <div className="min-h-screen bg-white text-brand-navy">
      <AppHeader />
      <main id="main-content" className="px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-9">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4 text-sm font-bold text-brand-blue">
            <Link href="/">← ホーム</Link>
            <Link href={`/unit/${chapter.unitId}`}>← {unit?.name ?? "単元"}</Link>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <p className="text-xs font-black tracking-[0.2em] text-brand-blue">FORMULA GUIDE</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight">{chapter.name}</h1>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              {chapter.description}
            </p>
          </div>
        </div>

        <ChapterIllustration chapterId={chapter.id} />

        <section aria-labelledby="formula-list-title" className="w-full max-w-4xl">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[10px] font-black tracking-[0.18em] text-brand-blue">FORMULA LIST</p>
              <h2 id="formula-list-title" className="mt-1 text-2xl font-black text-brand-navy">公式を確認する</h2>
            </div>
            <p className="text-sm font-semibold text-slate-500">{chapterFormulas.length}件の公式</p>
          </div>
          <div className="grid gap-4">
            {chapterFormulas.map((formula) => (
            <article
              key={formula.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <p className="text-[10px] font-black tracking-[0.18em] text-slate-400">KEY FORMULA</p>
              <h3 className="mt-1 text-xl font-bold">{formula.name}</h3>
              <FormulaMath
                math={formula.formula}
                className="mt-4 overflow-x-auto rounded-xl border border-blue-200 bg-gradient-to-r from-brand-soft to-white px-4 py-4 text-lg"
              />
              <p className="mt-3 leading-7 text-slate-600">{formula.description}</p>
            </article>
            ))}
          </div>
        </section>
      </div>
      </main>
      <AppFooter />
    </div>
  );
}
