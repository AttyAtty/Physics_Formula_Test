import Link from "next/link";
import QuizQuestionList from "@/components/QuizQuestionList";
import {
  getChapterById,
  getChapterIdsByUnit,
  getFormulasByChapters,
} from "@/data/formulas";
import type { Formula, QuizCount, QuizMode } from "@/types/formula";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const quizModeLabels: Record<QuizMode, string> = {
  "name-to-formula": "公式名から公式を書く",
  "formula-to-name": "公式から公式名を書く",
  "fill-blank": "穴埋め問題",
};

const quizCountLabels: Record<QuizCount, string> = {
  all: "全問",
  "5": "5問",
  "10": "10問",
  "15": "15問",
};

const quizCounts: QuizCount[] = ["all", "5", "10", "15"];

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

function normalizeCount(value: string | undefined): QuizCount {
  if (value === "5" || value === "10" || value === "15" || value === "all") {
    return value;
  }

  return "all";
}

function getRequestedChapterIds(params: {
  unit?: string;
  chapter?: string;
  chapters?: string;
}) {
  if (params.chapters) {
    return params.chapters
      .split(",")
      .map((chapterId) => chapterId.trim())
      .filter(Boolean);
  }

  if (params.chapter) {
    return [params.chapter];
  }

  if (params.unit) {
    return getChapterIdsByUnit(params.unit);
  }

  return [];
}

function shuffleFormulas(formulas: Formula[]) {
  const shuffled = [...formulas];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function limitFormulas(formulas: Formula[], count: QuizCount) {
  if (count === "all") {
    return formulas;
  }

  return formulas.slice(0, Number(count));
}

function buildQuizHref(params: URLSearchParams, count: QuizCount) {
  const nextParams = new URLSearchParams(params);
  nextParams.set("count", count);
  return `/quiz?${nextParams.toString()}`;
}

export default async function QuizPage({ searchParams }: Props) {
  const params = await searchParams;
  const mode = normalizeMode(normalizeValue(params.mode));
  const count = normalizeCount(normalizeValue(params.count));
  const unit = normalizeValue(params.unit);
  const chapter = normalizeValue(params.chapter);
  const chapters = normalizeValue(params.chapters);
  const chapterIds = getRequestedChapterIds({ unit, chapter, chapters });
  const selectedChapters = chapterIds
    .map((chapterId) => getChapterById(chapterId))
    .filter((selectedChapter) => selectedChapter !== undefined);
  const allMatchingFormulas = getFormulasByChapters(chapterIds);
  const quizFormulas = limitFormulas(shuffleFormulas(allMatchingFormulas), count);
  const midpoint = Math.ceil(quizFormulas.length / 2);
  const leftQuestions = quizFormulas.slice(0, midpoint);
  const rightQuestions = quizFormulas.slice(midpoint);
  const currentParams = new URLSearchParams();

  if (mode) {
    currentParams.set("mode", mode);
  }

  if (unit) {
    currentParams.set("unit", unit);
  }

  if (chapter) {
    currentParams.set("chapter", chapter);
  }

  if (chapters) {
    currentParams.set("chapters", chapters);
  }

  currentParams.set("count", count);

  return (
    <main className="quiz-print-page min-h-screen bg-slate-50 px-6 py-10 text-slate-950 print:bg-white">
      <div className="print-container mx-auto flex w-full max-w-4xl flex-col gap-8 print:gap-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-sm font-semibold text-teal-700">
            ホームへ戻る
          </Link>
        </div>

        <section className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm print:border-0 print:p-0 print:shadow-none">
          <header className="quiz-header border-b border-slate-200 pb-5 print:border-slate-500">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-500 print:text-slate-700">
                物理公式 小テスト
              </p>
              <h1 className="mt-1 text-3xl font-bold print:text-2xl">
                {quizModeLabels[mode]}
              </h1>
              <dl className="mt-4 grid gap-2 text-sm text-slate-600 print:text-slate-900">
                <div>
                  <dt className="inline font-semibold">範囲: </dt>
                  <dd className="inline">
                    {selectedChapters.length > 0
                      ? selectedChapters
                          .map((selectedChapter) => selectedChapter.name)
                          .join("、")
                      : "未選択"}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold">問題数: </dt>
                  <dd className="inline">{quizCountLabels[count]}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">出題数: </dt>
                  <dd className="inline">{quizFormulas.length}問</dd>
                </div>
              </dl>
            </div>

            <div className="score-area">
              <p className="name-line text-sm font-semibold text-slate-700">
                氏名: ____________________
              </p>
              <div className="score-box mt-3">
                <p className="text-sm font-bold">点数</p>
                <p className="score-value">　　　/ {quizFormulas.length}</p>
              </div>
            </div>
          </header>

          <div className="no-print mt-6">
            <p className="text-sm font-semibold text-slate-700">問題数</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {quizCounts.map((quizCount) => (
                <Link
                  key={quizCount}
                  href={buildQuizHref(currentParams, quizCount)}
                  className={`rounded-md border px-4 py-2 text-sm font-semibold transition ${
                    count === quizCount
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-slate-300 bg-white text-slate-900 hover:border-teal-600 hover:text-teal-700"
                  }`}
                >
                  {quizCountLabels[quizCount]}
                </Link>
              ))}
            </div>
          </div>

          <QuizQuestionList
            leftQuestions={leftQuestions}
            rightQuestions={rightQuestions}
            mode={mode}
            rightStartNumber={midpoint + 1}
          />
        </section>
      </div>
    </main>
  );
}
