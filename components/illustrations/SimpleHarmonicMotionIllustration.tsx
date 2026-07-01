export default function SimpleHarmonicMotionIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="単振動の模式図" className="w-full">
      <defs>
        <marker id="shm-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <rect x="35" y="80" width="18" height="70" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <path d="M53 115 C65 95 75 135 87 115 C99 95 109 135 121 115 C133 95 143 135 155 115" fill="none" stroke="#64748b" strokeWidth="3" />
      <rect x="155" y="95" width="48" height="40" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <line x1="230" y1="80" x2="230" y2="155" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />
      <text x="216" y="172" fontSize="13" fill="#64748b">つり合い</text>
      <line x1="230" y1="145" x2="180" y2="145" stroke="#0f766e" strokeWidth="3" markerEnd="url(#shm-arrow)" />
      <text x="199" y="163" fontSize="14" fill="#0f766e">x</text>
      <line x1="155" y1="88" x2="105" y2="88" stroke="#dc2626" strokeWidth="3" markerEnd="url(#shm-arrow)" />
      <text x="105" y="75" fontSize="14" fill="#dc2626">F = -kx</text>
      <line x1="115" y1="40" x2="230" y2="40" stroke="#64748b" strokeWidth="2" />
      <text x="165" y="32" fontSize="14" fill="#64748b">A</text>
    </svg>
  );
}
