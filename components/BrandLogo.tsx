import Image from "next/image";
import Link from "next/link";

type Props = {
  compact?: boolean;
  inverted?: boolean;
};

export function BrandMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <Image
      src="/physiq-icon.png"
      alt=""
      width={1254}
      height={1254}
      className={`${className} rounded-xl object-contain`}
      aria-hidden="true"
    />
  );
}

export default function BrandLogo({ compact = false, inverted = false }: Props) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center ${inverted ? "rounded-xl bg-white px-2 py-1" : ""}`}
      aria-label="PhysiQ ホーム"
    >
      {compact ? (
        <BrandMark />
      ) : (
        <Image
          src="/physiq-logo.png"
          alt="PhysiQ（フィジキュー）"
          width={652}
          height={210}
          priority
          className="h-auto w-[152px] object-contain sm:w-[172px]"
        />
      )}
    </Link>
  );
}
