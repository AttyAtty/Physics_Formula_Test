"use client";

import { useEffect, useState } from "react";
import PrintButton from "@/components/PrintButton";
import type { Formula, QuizMode } from "@/types/formula";

type Props = {
  formulas: Formula[];
  mode: QuizMode;
};

function getAnswer(formula: Formula, mode: QuizMode) {
  if (mode === "name-to-formula") {
    return formula.expression;
  }

  if (mode === "formula-to-name") {
    return formula.name;
  }

  return formula.answer;
}

function renderQuestion(formula: Formula, mode: QuizMode) {
  if (mode === "name-to-formula") {
    return (
      <>
        <p className="font-semibold">{formula.name}</p>
        <div className="mt-3 h-14 border-b border-slate-400" />
      </>
    );
  }

  if (mode === "formula-to-name") {
    return (
      <>
        <p className="rounded-md bg-slate-100 px-4 py-3 font-mono text-lg print:bg-white print:px-0">
          {formula.expression}
        </p>
        <div className="mt-3 h-12 border-b border-slate-400" />
      </>
    );
  }

  return (
    <>
      <p className="font-semibold">{formula.name}</p>
      <p className="mt-3 rounded-md bg-slate-100 px-4 py-3 font-mono text-lg print:bg-white print:px-0">
        {formula.blankExpression}
      </p>
      <div className="mt-3 h-10 border-b border-slate-400" />
    </>
  );
}

export default function QuizQuestionList({ formulas, mode }: Props) {
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    function removePrintAnswersClass() {
      document.body.classList.remove("print-answers");
    }

    window.addEventListener("afterprint", removePrintAnswersClass);

    return () => {
      window.removeEventListener("afterprint", removePrintAnswersClass);
      document.body.classList.remove("print-answers");
    };
  }, []);

  function printWithAnswers() {
    document.body.classList.add("print-answers");
    window.print();
  }

  if (formulas.length === 0) {
    return <p className="mt-6 text-slate-600">出題できる公式がありません。</p>;
  }

  return (
    <>
      <div className="no-print mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setShowAnswers((current) => !current)}
          className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-teal-600 hover:text-teal-700"
        >
          {showAnswers ? "解答を隠す" : "解答表示"}
        </button>
        <PrintButton />
        <button
          type="button"
          onClick={printWithAnswers}
          className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          解答付きで印刷
        </button>
      </div>

      <ol className="mt-6 grid gap-6">
        {formulas.map((formula, index) => (
          <li key={formula.id} className="break-inside-avoid">
            <div className="flex gap-4">
              <span className="font-semibold">{index + 1}.</span>
              <div className="flex-1">
                {renderQuestion(formula, mode)}
                <p
                  className={`quiz-answer mt-3 rounded-md border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-900 ${
                    showAnswers ? "block" : "hidden"
                  }`}
                >
                  答え: {getAnswer(formula, mode)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
