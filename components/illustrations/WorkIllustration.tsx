export default function WorkIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="仕事の模式図" className="w-full">
      <defs>
        <marker id="work-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="45" y1="152" x2="320" y2="152" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="130" y="113" width="62" height="34" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <line x1="100" y1="124" x2="158" y2="82" stroke="#dc2626" strokeWidth="3" markerEnd="url(#work-arrow)" />
      <text x="112" y="88" fontSize="14" fill="#dc2626">F</text>
      <path d="M118 125 A34 34 0 0 1 145 96" fill="none" stroke="#64748b" strokeWidth="2" />
      <text x="135" y="122" fontSize="13" fill="#64748b">θ</text>
      <line x1="130" y1="170" x2="250" y2="170" stroke="#0f766e" strokeWidth="3" markerEnd="url(#work-arrow)" />
      <text x="185" y="190" fontSize="14" fill="#0f766e">x</text>
      <text x="205" y="92" fontSize="16" fill="#0f172a">W = Fx cosθ</text>
    </svg>
  );
}
