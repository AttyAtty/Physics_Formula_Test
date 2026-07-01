"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => {
        document.body.classList.remove("print-answers");
        window.print();
      }}
      className="no-print rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
    >
      印刷する
    </button>
  );
}
