export default function KineticEnergyIllustration() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="運動エネルギーの模式図" className="w-full">
      <defs>
        <marker id="kinetic-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0f766e" />
        </marker>
      </defs>
      <line x1="40" y1="150" x2="320" y2="150" stroke="#cbd5e1" strokeWidth="3" />
      <circle cx="115" cy="128" r="22" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
      <text x="108" y="133" fontSize="15" fill="#0f172a">m</text>
      <line x1="140" y1="128" x2="245" y2="128" stroke="#0f766e" strokeWidth="4" markerEnd="url(#kinetic-arrow)" />
      <text x="185" y="112" fontSize="15" fill="#0f766e">v</text>
      <text x="178" y="68" fontSize="18" fill="#0f172a">K = 1/2 mv^2</text>
    </svg>
  );
}
