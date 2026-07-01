export default function UniformAccelerationIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="等加速度運動の模式図" className="w-full">
      <defs>
        <marker id="accel-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="35" y1="152" x2="325" y2="152" stroke="#cbd5e1" strokeWidth="3" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${60 + i * 95} 0)`}>
          <rect x="0" y="118" width="42" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="10" cy="146" r="5" fill="#334155" />
          <circle cx="32" cy="146" r="5" fill="#334155" />
          <line x1="44" y1="124" x2={80 + i * 18} y2="124" stroke="#0f766e" strokeWidth="3" markerEnd="url(#accel-arrow)" />
        </g>
      ))}
      <text x="92" y="108" fontSize="14" fill="#0f766e">v_0</text>
      <text x="274" y="108" fontSize="14" fill="#0f766e">v</text>
      <line x1="125" y1="68" x2="235" y2="68" stroke="#dc2626" strokeWidth="3" markerEnd="url(#accel-arrow)" />
      <text x="162" y="55" fontSize="14" fill="#dc2626">a 一定</text>
      <text x="70" y="176" fontSize="13" fill="#475569">t</text>
      <text x="165" y="176" fontSize="13" fill="#475569">2t</text>
      <text x="260" y="176" fontSize="13" fill="#475569">3t</text>
    </svg>
  );
}
