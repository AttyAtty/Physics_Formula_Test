"use client";

import { BlockMath, InlineMath } from "react-katex";

type Props = {
  math: string;
  block?: boolean;
  className?: string;
};

export default function FormulaMath({ math, block = true, className }: Props) {
  if (block) {
    return (
      <div className={className}>
        <BlockMath math={math} />
      </div>
    );
  }

  return (
    <span className={className}>
      <InlineMath math={math} />
    </span>
  );
}
