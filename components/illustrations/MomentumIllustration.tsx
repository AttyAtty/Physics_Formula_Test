export default function MomentumIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="運動量の模式図" className="w-full">
      <defs>
        <marker id="momentum-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="35" y1="150" x2="325" y2="150" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="70" y="112" width="58" height="30" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <circle cx="84" cy="146" r="6" fill="#334155" />
      <circle cx="115" cy="146" r="6" fill="#334155" />
      <text x="92" y="132" fontSize="14" fill="#0f172a">m</text>
      <line x1="130" y1="126" x2="220" y2="126" stroke="#0f766e" strokeWidth="4" markerEnd="url(#momentum-arrow)" />
      <text x="166" y="111" fontSize="14" fill="#0f766e">v</text>
      <text x="225" y="130" fontSize="17" fill="#0f172a">p = mv</text>
      <line x1="70" y1="70" x2="145" y2="70" stroke="#64748b" strokeWidth="3" markerEnd="url(#momentum-arrow)" />
      <line x1="230" y1="70" x2="300" y2="70" stroke="#64748b" strokeWidth="3" markerEnd="url(#momentum-arrow)" />
      <text x="150" y="75" fontSize="13" fill="#64748b">衝突前後で合計を比べる</text>
    </svg>
  );
}
