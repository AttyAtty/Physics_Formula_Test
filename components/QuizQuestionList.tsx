"use client";

import { useEffect, useState } from "react";
import FormulaMath from "@/components/FormulaMath";
import PrintButton from "@/components/PrintButton";
import type { Formula, QuizMode } from "@/types/formula";

type Props = {
  leftQuestions: Formula[];
  rightQuestions: Formula[];
  mode: QuizMode;
  rightStartNumber: number;
};

function renderQuestion(formula: Formula, mode: QuizMode) {
  if (mode === "name-to-formula") {
    return (
      <>
        <p className="font-semibold">{formula.name}</p>
        <div className="answer-line mt-1.5 h-8 border-b border-slate-400" />
      </>
    );
  }

  if (mode === "formula-to-name") {
    return (
      <>
        <FormulaMath
          math={formula.formula}
          className="quiz-formula mt-1.5 overflow-x-auto rounded-md bg-slate-100 px-3 py-1.5 text-base print:bg-white print:px-0"
        />
        <div className="answer-line mt-1.5 h-7 border-b border-slate-400" />
      </>
    );
  }

  return (
    <>
      <p className="font-semibold">{formula.name}</p>
      <FormulaMath
        math={formula.blankFormula}
        className="quiz-formula mt-1.5 overflow-x-auto rounded-md bg-slate-100 px-3 py-1.5 text-base print:bg-white print:px-0"
      />
      <div className="answer-line mt-1.5 h-7 border-b border-slate-400" />
    </>
  );
}

function AnswerDisplay({ formula, mode }: { formula: Formula; mode: QuizMode }) {
  const isFormulaAnswer = mode === "name-to-formula" || mode === "fill-blank";

  return (
    <div className="quiz-answer-content">
      <span className="shrink-0">答え:</span>
      {isFormulaAnswer ? (
        <FormulaMath
          math={formula.formula}
          className="answer-formula min-w-0 flex-1 overflow-x-auto"
        />
      ) : (
        <span className="min-w-0 flex-1">{formula.name}</span>
      )}
    </div>
  );
}

function renderQuizItem(
  formula: Formula,
  mode: QuizMode,
  questionNumber: number,
  showAnswers: boolean,
) {
  return (
    <li key={formula.id} className="quiz-item break-inside-avoid">
      <div className="flex gap-2.5">
        <span className="w-7 shrink-0 font-semibold">{questionNumber}.</span>
        <div className="min-w-0 flex-1">
          {renderQuestion(formula, mode)}
          <div
            className={`quiz-answer mt-2 rounded-md border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-900 ${
              showAnswers ? "block" : "hidden"
            }`}
          >
            <AnswerDisplay formula={formula} mode={mode} />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function QuizQuestionList({
  leftQuestions,
  rightQuestions,
  mode,
  rightStartNumber,
}: Props) {
  const [showAnswers, setShowAnswers] = useState(false);
  const questionCount = leftQuestions.length + rightQuestions.length;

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

  if (questionCount === 0) {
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

      <div className="quiz-grid quiz-columns mt-5">
        <ol className="quiz-column">
          {leftQuestions.map((formula, index) =>
            renderQuizItem(formula, mode, index + 1, showAnswers),
          )}
        </ol>
        <ol className="quiz-column">
          {rightQuestions.map((formula, index) =>
            renderQuizItem(formula, mode, rightStartNumber + index, showAnswers),
          )}
        </ol>
      </div>
    </>
  );
}
