"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Chapter, QuizMode } from "@/types/formula";

type Props = {
  chapters: Chapter[];
};

const quizModes: { id: QuizMode; label: string }[] = [
  { id: "name-to-formula", label: "公式名から公式を書く" },
  { id: "formula-to-name", label: "公式から公式名を書く" },
  { id: "fill-blank", label: "穴埋め問題" },
];

export default function UnitChapterSelector({ chapters }: Props) {
  const router = useRouter();
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(
    chapters.map((chapter) => chapter.id),
  );
  const [mode, setMode] = useState<QuizMode>("name-to-formula");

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
      chapters: selectedChapterIds.join(","),
      mode,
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
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">小テストを作成</h2>
        <span className="text-sm text-slate-500">{selectedLabel}</span>
      </div>

      <div className="mt-5 grid gap-3">
        {chapters.map((chapter) => (
          <label
            key={chapter.id}
            className="flex cursor-pointer gap-3 rounded-md border border-slate-200 p-4 transition hover:border-teal-500"
          >
            <input
              type="checkbox"
              checked={selectedChapterIds.includes(chapter.id)}
              onChange={() => toggleChapter(chapter.id)}
              className="mt-1 h-4 w-4 accent-teal-700"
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
              className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-3 text-sm transition hover:border-teal-500"
            >
              <input
                type="radio"
                name="quiz-mode"
                value={quizMode.id}
                checked={mode === quizMode.id}
                onChange={() => setMode(quizMode.id)}
                className="accent-teal-700"
              />
              {quizMode.label}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={createQuiz}
        disabled={!canCreateQuiz}
        className="mt-6 rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        小テストを作る
      </button>
    </section>
  );
}
