export default function ImpulseIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="力積の模式図" className="w-full">
      <defs>
        <marker id="impulse-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <circle cx="120" cy="122" r="22" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <rect x="225" y="88" width="22" height="75" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <line x1="238" y1="124" x2="152" y2="124" stroke="#dc2626" strokeWidth="4" markerEnd="url(#impulse-arrow)" />
      <text x="188" y="110" fontSize="14" fill="#dc2626">F</text>
      <line x1="95" y1="160" x2="145" y2="160" stroke="#0f766e" strokeWidth="3" markerEnd="url(#impulse-arrow)" />
      <text x="108" y="182" fontSize="14" fill="#0f766e">Δp</text>
      <line x1="220" y1="45" x2="270" y2="45" stroke="#64748b" strokeWidth="2" />
      <line x1="220" y1="38" x2="220" y2="52" stroke="#64748b" strokeWidth="2" />
      <line x1="270" y1="38" x2="270" y2="52" stroke="#64748b" strokeWidth="2" />
      <text x="229" y="34" fontSize="14" fill="#64748b">Δt</text>
      <text x="63" y="45" fontSize="17" fill="#0f172a">I = FΔt = Δp</text>
    </svg>
  );
}
