export default function RelativeVelocityIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="相対速度の模式図" className="w-full">
      <defs>
        <marker id="relative-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="30" y1="150" x2="330" y2="150" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="65" y="112" width="56" height="30" rx="4" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
      <circle cx="78" cy="146" r="6" fill="#334155" />
      <circle cx="108" cy="146" r="6" fill="#334155" />
      <text x="83" y="132" fontSize="15" fill="#0f172a">A</text>
      <line x1="122" y1="122" x2="185" y2="122" stroke="#0f766e" strokeWidth="3" markerEnd="url(#relative-arrow)" />
      <text x="140" y="112" fontSize="14" fill="#0f766e">v_A</text>
      <rect x="220" y="112" width="56" height="30" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <circle cx="233" cy="146" r="6" fill="#334155" />
      <circle cx="263" cy="146" r="6" fill="#334155" />
      <text x="238" y="132" fontSize="15" fill="#0f172a">B</text>
      <line x1="276" y1="122" x2="320" y2="122" stroke="#0f766e" strokeWidth="3" markerEnd="url(#relative-arrow)" />
      <text x="292" y="112" fontSize="14" fill="#0f766e">v_B</text>
      <line x1="248" y1="70" x2="168" y2="70" stroke="#dc2626" strokeWidth="3" markerEnd="url(#relative-arrow)" />
      <text x="168" y="58" fontSize="14" fill="#dc2626">v_B - v_A</text>
    </svg>
  );
}
