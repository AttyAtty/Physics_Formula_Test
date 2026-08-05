import BrandLogo from "@/components/BrandLogo";

export default function AppFooter() {
  return (
    <footer className="safe-area-footer no-print border-t border-slate-700 bg-brand-navy px-5 py-8 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <BrandLogo inverted />
        <p className="text-xs text-slate-400">© 2026 PhysiQ · Physics + Quiz</p>
      </div>
    </footer>
  );
}
