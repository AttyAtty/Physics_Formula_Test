export default function RestitutionIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="反発係数の模式図" className="w-full">
      <defs>
        <marker id="restitution-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <text x="48" y="35" fontSize="14" fill="#0f172a">衝突前</text>
      <circle cx="85" cy="75" r="18" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <circle cx="190" cy="75" r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <line x1="105" y1="75" x2="152" y2="75" stroke="#0f766e" strokeWidth="3" markerEnd="url(#restitution-arrow)" />
      <line x1="170" y1="75" x2="132" y2="75" stroke="#dc2626" strokeWidth="3" markerEnd="url(#restitution-arrow)" />
      <text x="120" y="62" fontSize="13" fill="#0f766e">相対速度</text>
      <text x="48" y="125" fontSize="14" fill="#0f172a">衝突後</text>
      <circle cx="120" cy="157" r="18" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <circle cx="210" cy="157" r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <line x1="100" y1="157" x2="60" y2="157" stroke="#0f766e" strokeWidth="3" markerEnd="url(#restitution-arrow)" />
      <line x1="230" y1="157" x2="282" y2="157" stroke="#dc2626" strokeWidth="3" markerEnd="url(#restitution-arrow)" />
      <text x="245" y="112" fontSize="16" fill="#0f172a">e = 後 / 前</text>
    </svg>
  );
}
