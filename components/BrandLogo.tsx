import Link from "next/link";

type Props = {
  compact?: boolean;
  inverted?: boolean;
};

export function BrandMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id="physiq-mark" x1="6" y1="7" x2="43" y2="41">
          <stop stopColor="#1E6BFF" />
          <stop offset="1" stopColor="#27A4FF" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="#E6F3FF" />
      <circle cx="23" cy="23" r="14" fill="none" stroke="url(#physiq-mark)" strokeWidth="7" />
      <path d="M32 33 39 40" stroke="url(#physiq-mark)" strokeWidth="7" strokeLinecap="round" />
      <path d="M19 14h7l5 5v14H17V16a2 2 0 0 1 2-2Z" fill="white" />
      <path d="M26 14v5h5" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 23h8M20 27c2-3 4 3 8 0M20 31h5" fill="none" stroke="#3b82f6" strokeWidth="1.35" strokeLinecap="round" />
      <ellipse cx="23" cy="23" rx="20" ry="8" fill="none" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="2 2" transform="rotate(-25 23 23)" />
      <circle cx="5.5" cy="29" r="2.2" fill="#00C2B8" />
    </svg>
  );
}

export default function BrandLogo({ compact = false, inverted = false }: Props) {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="PhysiQ ホーム">
      <BrandMark />
      {!compact && (
        <span className="flex flex-col">
          <span className={`text-xl font-black leading-none tracking-tight ${inverted ? "text-white" : "text-brand-navy"}`}>
            Physi<span className="text-brand-blue">Q</span>
          </span>
          <span className={`mt-1 text-[10px] font-bold tracking-[0.18em] ${inverted ? "text-slate-400" : "text-slate-500"}`}>
            フィジキュー · 物理学習アプリ
          </span>
        </span>
      )}
    </Link>
  );
}
