export default function EnergyConservationIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="力学的エネルギー保存の模式図" className="w-full">
      <defs>
        <marker id="energy-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <path d="M40 60 C105 60 120 152 190 152 C245 152 260 92 320 92" fill="none" stroke="#64748b" strokeWidth="4" />
      <circle cx="70" cy="59" r="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <circle cx="190" cy="151" r="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <line x1="75" y1="70" x2="117" y2="105" stroke="#0f766e" strokeWidth="3" markerEnd="url(#energy-arrow)" />
      <line x1="202" y1="148" x2="260" y2="118" stroke="#0f766e" strokeWidth="3" markerEnd="url(#energy-arrow)" />
      <text x="44" y="35" fontSize="14" fill="#b45309">U 大</text>
      <text x="176" y="180" fontSize="14" fill="#2563eb">K 大</text>
      <text x="210" y="45" fontSize="17" fill="#0f172a">K + U = 一定</text>
    </svg>
  );
}
