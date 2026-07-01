export default function PotentialEnergyIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="位置エネルギーの模式図" className="w-full">
      <defs>
        <marker id="potential-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="45" y1="165" x2="320" y2="165" stroke="#94a3b8" strokeWidth="3" />
      <text x="48" y="185" fontSize="13" fill="#64748b">基準面</text>
      <rect x="185" y="62" width="42" height="32" rx="5" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <line x1="155" y1="94" x2="155" y2="165" stroke="#64748b" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="145" y1="94" x2="145" y2="165" stroke="#0f766e" strokeWidth="3" markerEnd="url(#potential-arrow)" />
      <text x="122" y="134" fontSize="15" fill="#0f766e">h</text>
      <line x1="206" y1="94" x2="206" y2="128" stroke="#dc2626" strokeWidth="3" markerEnd="url(#potential-arrow)" />
      <text x="215" y="118" fontSize="14" fill="#dc2626">mg</text>
      <text x="185" y="40" fontSize="18" fill="#0f172a">U = mgh</text>
    </svg>
  );
}
