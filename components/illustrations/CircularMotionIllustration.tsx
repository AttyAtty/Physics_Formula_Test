export default function CircularMotionIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="円運動の模式図" className="w-full">
      <defs>
        <marker id="circular-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <circle cx="180" cy="102" r="62" fill="none" stroke="#94a3b8" strokeWidth="3" />
      <circle cx="180" cy="102" r="4" fill="#334155" />
      <circle cx="242" cy="102" r="13" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <line x1="180" y1="102" x2="240" y2="102" stroke="#64748b" strokeWidth="2" />
      <text x="207" y="96" fontSize="14" fill="#64748b">r</text>
      <line x1="242" y1="102" x2="242" y2="50" stroke="#0f766e" strokeWidth="3" markerEnd="url(#circular-arrow)" />
      <text x="250" y="75" fontSize="14" fill="#0f766e">v</text>
      <line x1="232" y1="102" x2="192" y2="102" stroke="#dc2626" strokeWidth="3" markerEnd="url(#circular-arrow)" />
      <text x="198" y="121" fontSize="14" fill="#dc2626">F, a</text>
      <text x="80" y="35" fontSize="17" fill="#0f172a">中心向きの力で曲がる</text>
    </svg>
  );
}
