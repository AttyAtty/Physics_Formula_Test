export default function GravitationIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="万有引力の模式図" className="w-full">
      <defs>
        <marker id="gravity-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <circle cx="105" cy="105" r="36" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <text x="92" y="110" fontSize="15" fill="#0f172a">m_1</text>
      <circle cx="255" cy="105" r="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <text x="243" y="110" fontSize="15" fill="#0f172a">m_2</text>
      <line x1="141" y1="105" x2="226" y2="105" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
      <text x="175" y="94" fontSize="14" fill="#64748b">r</text>
      <line x1="150" y1="82" x2="210" y2="82" stroke="#dc2626" strokeWidth="3" markerEnd="url(#gravity-arrow)" />
      <line x1="210" y1="128" x2="150" y2="128" stroke="#0f766e" strokeWidth="3" markerEnd="url(#gravity-arrow)" />
      <text x="170" y="70" fontSize="14" fill="#dc2626">F</text>
      <text x="170" y="151" fontSize="14" fill="#0f766e">F</text>
      <text x="82" y="38" fontSize="16" fill="#0f172a">F = Gm_1m_2 / r^2</text>
    </svg>
  );
}
