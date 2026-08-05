"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => {
        document.body.classList.remove("print-answers");
        window.print();
      }}
      className="no-print rounded-xl bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
    >
      印刷する
    </button>
  );
}
