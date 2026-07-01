import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  label: string;
};

export function IllustrationSvg({ children, label }: Props) {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label={label} className="w-full">
      <defs>
        <marker id="diagram-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
        <marker id="diagram-red-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#dc2626" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = "#0f766e",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: "#0f766e" | "#dc2626" | "#64748b";
}) {
  const marker = color === "#dc2626" ? "url(#diagram-red-arrow)" : "url(#diagram-arrow)";

  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" markerEnd={marker} />
  );
}

export function Label({
  x,
  y,
  children,
  color = "#0f172a",
  size = 14,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color}>
      {children}
    </text>
  );
}
