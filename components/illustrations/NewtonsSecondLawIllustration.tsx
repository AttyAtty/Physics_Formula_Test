export default function NewtonsSecondLawIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="運動方程式の模式図" className="w-full">
      <defs>
        <marker id="newton-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="45" y1="150" x2="320" y2="150" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="135" y="105" width="80" height="42" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
      <text x="160" y="130" fontSize="16" fill="#0f172a">m</text>
      <line x1="75" y1="126" x2="132" y2="126" stroke="#dc2626" strokeWidth="4" markerEnd="url(#newton-arrow)" />
      <text x="92" y="112" fontSize="15" fill="#dc2626">F</text>
      <line x1="216" y1="126" x2="286" y2="126" stroke="#0f766e" strokeWidth="3" markerEnd="url(#newton-arrow)" />
      <text x="250" y="112" fontSize="15" fill="#0f766e">a</text>
      <text x="143" y="72" fontSize="18" fill="#0f172a">F = ma</text>
    </svg>
  );
}
