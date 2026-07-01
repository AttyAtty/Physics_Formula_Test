export default function FreeFallIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="落体運動の模式図" className="w-full">
      <defs>
        <marker id="fall-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="55" y1="170" x2="310" y2="170" stroke="#94a3b8" strokeWidth="3" />
      <line x1="85" y1="45" x2="85" y2="170" stroke="#64748b" strokeWidth="2" strokeDasharray="5 5" />
      <text x="62" y="112" fontSize="14" fill="#475569">h</text>
      <circle cx="180" cy="50" r="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <circle cx="180" cy="100" r="10" fill="#fecaca" stroke="#dc2626" strokeWidth="2" opacity="0.8" />
      <circle cx="180" cy="145" r="7" fill="#fecaca" stroke="#dc2626" strokeWidth="2" opacity="0.55" />
      <line x1="215" y1="45" x2="215" y2="88" stroke="#0f766e" strokeWidth="3" markerEnd="url(#fall-arrow)" />
      <line x1="240" y1="84" x2="240" y2="145" stroke="#0f766e" strokeWidth="3" markerEnd="url(#fall-arrow)" />
      <text x="225" y="54" fontSize="14" fill="#0f766e">g</text>
      <text x="252" y="116" fontSize="14" fill="#0f766e">v</text>
      <text x="140" y="32" fontSize="14" fill="#0f172a">自由落下</text>
    </svg>
  );
}
