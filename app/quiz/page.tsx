import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import {
  getChapterById,
  getFormulasByChapters,
} from "@/data/formulas";
import type { QuizMode } from "@/types/formula";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const quizModeLabels: Record<QuizMode, string> = {
  "name-to-formula": "公式名から公式を書く",
  "formula-to-name": "公式から公式名を書く",
  "fill-blank": "穴埋め問題",
};

function normalizeValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeMode(value: string | undefined): QuizMode {
  if (
    value === "formula-to-name" ||
    value === "fill-blank" ||
    value === "name-to-formula"
  ) {
    return value;
  }

  return "name-to-formula";
}

export default async function QuizPage({ searchParams }: Props) {
  const params = await searchParams;
  const chapterIds = (normalizeValue(params.chapters) ?? "")
    .split(",")
    .map((chapterId) => chapterId.trim())
    .filter(Boolean);
  const mode = normalizeMode(normalizeValue(params.mode));
  const quizFormulas = getFormulasByChapters(chapterIds);
  const selectedChapters = chapterIds
    .map((chapterId) => getChapterById(chapterId))
    .filter((chapter) => chapter !== undefined);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950 print:bg-white print:px-0 print:py-0">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 print:max-w-none print:gap-5">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-sm font-semibold text-teal-700">
            ホームへ戻る
          </Link>
          <PrintButton />
        </div>

        <section className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm print:border-0 print:p-0 print:shadow-none">
          <div className="border-b border-slate-200 pb-5 print:border-slate-400">
            <p className="text-sm font-semibold text-slate-500">物理公式 小テスト</p>
            <h1 className="mt-2 text-3xl font-bold">{quizModeLabels[mode]}</h1>
            <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2 print:grid-cols-2">
              <p>範囲: {selectedChapters.map((chapter) => chapter.name).join("、")}</p>
              <p>氏名: ____________________</p>
            </div>
          </div>

          {quizFormulas.length === 0 ? (
            <p className="mt-6 text-slate-600">出題できる公式がありません。</p>
          ) : (
            <ol className="mt-6 grid gap-6">
              {quizFormulas.map((formula, index) => (
                <li key={formula.id} className="break-inside-avoid">
                  <div className="flex gap-4">
                    <span className="font-semibold">{index + 1}.</span>
                    <div className="flex-1">
                      {mode === "name-to-formula" && (
                        <>
                          <p className="font-semibold">{formula.name}</p>
                          <div className="mt-3 h-14 border-b border-slate-400" />
                        </>
                      )}

                      {mode === "formula-to-name" && (
                        <>
                          <p className="rounded-md bg-slate-100 px-4 py-3 font-mono text-lg print:bg-white print:px-0">
                            {formula.expression}
                          </p>
                          <div className="mt-3 h-12 border-b border-slate-400" />
                        </>
                      )}

                      {mode === "fill-blank" && (
                        <>
                          <p className="font-semibold">{formula.name}</p>
                          <p className="mt-3 rounded-md bg-slate-100 px-4 py-3 font-mono text-lg print:bg-white print:px-0">
                            {formula.blankExpression}
                          </p>
                          <div className="mt-3 h-10 border-b border-slate-400" />
                        </>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>

        {quizFormulas.length > 0 && (
          <section className="no-print rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">解答</h2>
            <ol className="mt-4 grid gap-2 text-sm text-slate-700">
              {quizFormulas.map((formula, index) => (
                <li key={formula.id}>
                  {index + 1}.{" "}
                  {mode === "name-to-formula" && formula.expression}
                  {mode === "formula-to-name" && formula.name}
                  {mode === "fill-blank" && formula.answer}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}
