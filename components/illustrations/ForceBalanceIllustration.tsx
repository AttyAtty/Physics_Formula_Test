export default function ForceBalanceIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="力のつり合いの模式図" className="w-full">
      <defs>
        <marker id="balance-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="75" y1="150" x2="285" y2="150" stroke="#94a3b8" strokeWidth="3" />
      <rect x="145" y="105" width="70" height="42" rx="5" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <line x1="180" y1="105" x2="180" y2="55" stroke="#0f766e" strokeWidth="3" markerEnd="url(#balance-arrow)" />
      <text x="190" y="75" fontSize="14" fill="#0f766e">N</text>
      <line x1="180" y1="147" x2="180" y2="190" stroke="#dc2626" strokeWidth="3" markerEnd="url(#balance-arrow)" />
      <text x="190" y="178" fontSize="14" fill="#dc2626">mg</text>
      <line x1="145" y1="126" x2="100" y2="126" stroke="#64748b" strokeWidth="3" markerEnd="url(#balance-arrow)" />
      <line x1="215" y1="126" x2="260" y2="126" stroke="#64748b" strokeWidth="3" markerEnd="url(#balance-arrow)" />
      <text x="122" y="114" fontSize="13" fill="#475569">F</text>
      <text x="238" y="114" fontSize="13" fill="#475569">F</text>
      <text x="141" y="36" fontSize="16" fill="#0f172a">合力 = 0</text>
    </svg>
  );
}
