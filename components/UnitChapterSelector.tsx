"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Chapter, QuizCount, QuizMode, UnitId } from "@/types/formula";

type Props = {
  chapters: Chapter[];
  unitId: UnitId;
};

const quizModes: { id: QuizMode; label: string }[] = [
  { id: "name-to-formula", label: "公式名から公式を書く" },
  { id: "formula-to-name", label: "公式から公式名を書く" },
  { id: "fill-blank", label: "穴埋め問題" },
];

const quizCounts: { id: QuizCount; label: string }[] = [
  { id: "all", label: "全問" },
  { id: "5", label: "5問" },
  { id: "10", label: "10問" },
  { id: "15", label: "15問" },
];

export default function UnitChapterSelector({ chapters, unitId }: Props) {
  const router = useRouter();
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(
    chapters.map((chapter) => chapter.id),
  );
  const [mode, setMode] = useState<QuizMode>("name-to-formula");
  const [count, setCount] = useState<QuizCount>("all");

  const canCreateQuiz = selectedChapterIds.length > 0;
  const selectedLabel = useMemo(
    () => `${selectedChapterIds.length}章を選択中`,
    [selectedChapterIds.length],
  );

  function toggleChapter(chapterId: string) {
    setSelectedChapterIds((current) =>
      current.includes(chapterId)
        ? current.filter((id) => id !== chapterId)
        : [...current, chapterId],
    );
  }

  function createQuiz() {
    if (!canCreateQuiz) {
      return;
    }

    const params = new URLSearchParams({
      unit: unitId,
      chapters: selectedChapterIds.join(","),
      mode,
      count,
    });
    router.push(`/quiz?${params.toString()}`);
  }

  if (chapters.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-slate-600">
        この単元の公式データは準備中です。
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-[10px] font-black tracking-[0.18em] text-brand-blue">QUIZ BUILDER</p><h2 className="mt-1 text-xl font-black">小テストを作成</h2></div>
        <span className="text-sm text-slate-500">{selectedLabel}</span>
      </div>

      <div className="mt-5 grid gap-3">
        {chapters.map((chapter) => (
          <label
            key={chapter.id}
            className="flex cursor-pointer gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-brand-sky hover:bg-brand-soft/40"
          >
            <input
              type="checkbox"
              checked={selectedChapterIds.includes(chapter.id)}
              onChange={() => toggleChapter(chapter.id)}
              className="mt-1 h-4 w-4 accent-brand-blue"
            />
            <span>
              <span className="block font-semibold text-slate-900">{chapter.name}</span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">
                {chapter.description}
              </span>
            </span>
          </label>
        ))}
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-slate-700">出題モード</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {quizModes.map((quizMode) => (
            <label
              key={quizMode.id}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-3 text-sm transition hover:border-brand-sky"
            >
              <input
                type="radio"
                name="quiz-mode"
                value={quizMode.id}
                checked={mode === quizMode.id}
                onChange={() => setMode(quizMode.id)}
                className="accent-brand-blue"
              />
              {quizMode.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-slate-700">問題数</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {quizCounts.map((quizCount) => (
            <label
              key={quizCount.id}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-3 text-sm transition hover:border-brand-sky"
            >
              <input
                type="radio"
                name="quiz-count"
                value={quizCount.id}
                checked={count === quizCount.id}
                onChange={() => setCount(quizCount.id)}
                className="accent-brand-blue"
              />
              {quizCount.label}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={createQuiz}
        disabled={!canCreateQuiz}
        className="mt-6 rounded-xl bg-brand-blue px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        小テストを作る →
      </button>
    </section>
  );
}
