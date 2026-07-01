import { Arrow, IllustrationSvg, Label } from "@/components/illustrations/IllustrationBase";

export function PhotoelectricEffectIllustration() {
  return (
    <IllustrationSvg label="光電効果の模式図">
      <rect x="95" y="125" width="180" height="28" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
      {[80, 105, 130].map((x) => <Arrow key={x} x1={x} y1={45} x2={145} y2={118} color="#dc2626" />)}
      <circle cx="190" cy="108" r="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Arrow x1={196} y1={104} x2={260} y2={70} />
      <Label x={82} y={38} color="#dc2626">光 hf</Label>
      <Label x={252} y={62}>電子</Label>
      <Label x={122} y={180}>K_max = hf - W</Label>
    </IllustrationSvg>
  );
}

export function PhotonIllustration() {
  return (
    <IllustrationSvg label="光子の模式図">
      <path d="M45 105 C75 55 105 55 135 105 S195 155 225 105 S285 55 315 105" fill="none" stroke="#0f766e" strokeWidth="3" />
      <circle cx="178" cy="105" r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <Label x={166} y={111}>hf</Label>
      <Arrow x1={215} y1={65} x2={290} y2={65} />
      <Label x={114} y={35}>E = hf</Label>
    </IllustrationSvg>
  );
}

export function MatterWaveIllustration() {
  return (
    <IllustrationSvg label="物質波の模式図">
      <circle cx="85" cy="105" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Arrow x1={100} y1={105} x2={165} y2={105} />
      <path d="M175 105 C205 65 235 65 265 105 S315 145 340 105" fill="none" stroke="#0f766e" strokeWidth="3" />
      <Label x={116} y={92}>p</Label>
      <Label x={230} y={152}>λ = h/p</Label>
    </IllustrationSvg>
  );
}

export function BohrModelIllustration() {
  return (
    <IllustrationSvg label="ボーア模型の模式図">
      <circle cx="180" cy="105" r="14" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <ellipse cx="180" cy="105" rx="82" ry="45" fill="none" stroke="#64748b" strokeWidth="2" />
      <ellipse cx="180" cy="105" rx="110" ry="65" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="252" cy="105" r="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Arrow x1={245} y1={90} x2={225} y2={75} />
      <Label x={92} y={42}>mvr = nh/2π</Label>
      <Label x={168} y={111}>核</Label>
    </IllustrationSvg>
  );
}

export function HydrogenEnergyLevelIllustration() {
  return (
    <IllustrationSvg label="水素原子のエネルギー準位の模式図">
      {[55, 90, 125, 160].map((y, i) => (
        <g key={y}>
          <line x1="95" y1={y} x2="265" y2={y} stroke="#64748b" strokeWidth="2" />
          <Label x={270} y={y + 5}>n={4 - i}</Label>
        </g>
      ))}
      <Arrow x1={180} y1={58} x2={180} y2={122} color="#dc2626" />
      <Label x={190} y={92} color="#dc2626">hf</Label>
      <Label x={96} y={188}>E_n = -13.6/n² eV</Label>
    </IllustrationSvg>
  );
}

export function AtomicNucleusIllustration() {
  return (
    <IllustrationSvg label="原子核の模式図">
      {[150, 178, 205, 165, 192].map((x, i) => (
        <circle key={i} cx={x} cy={88 + (i % 2) * 30} r="17" fill={i % 2 ? "#dbeafe" : "#fee2e2"} stroke="#64748b" strokeWidth="2" />
      ))}
      <Label x={92} y={60}>陽子 p</Label>
      <Label x={225} y={60}>中性子 n</Label>
      <Label x={142} y={170}>A = Z + N</Label>
    </IllustrationSvg>
  );
}

export function RadioactiveDecayIllustration() {
  return (
    <IllustrationSvg label="放射性崩壊の模式図">
      <circle cx="115" cy="105" r="30" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <Arrow x1={150} y1={105} x2={210} y2={105} />
      <circle cx="245" cy="95" r="22" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <circle cx="285" cy="125" r="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <Label x={90} y={150}>崩壊前</Label>
      <Label x={232} y={158}>崩壊後</Label>
      <Label x={115} y={42}>{"N = N_0e^{-λt}"}</Label>
    </IllustrationSvg>
  );
}

export function HalfLifeIllustration() {
  return (
    <IllustrationSvg label="半減期の模式図">
      <line x1="55" y1="155" x2="315" y2="155" stroke="#64748b" strokeWidth="2" />
      <line x1="55" y1="40" x2="55" y2="155" stroke="#64748b" strokeWidth="2" />
      <path d="M60 50 C120 76 165 103 210 127 S280 150 315 153" fill="none" stroke="#0f766e" strokeWidth="3" />
      <line x1="55" y1="100" x2="150" y2="100" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 4" />
      <line x1="150" y1="100" x2="150" y2="155" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 4" />
      <Label x={135} y={175}>T</Label>
      <Label x={70} y={34}>N</Label>
    </IllustrationSvg>
  );
}

export function NuclearReactionIllustration() {
  return (
    <IllustrationSvg label="核反応の模式図">
      <circle cx="90" cy="105" r="24" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <circle cx="145" cy="105" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Arrow x1={165} y1={105} x2={210} y2={105} />
      <circle cx="245" cy="88" r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <circle cx="280" cy="128" r="16" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Arrow x1={240} y1={145} x2={300} y2={165} color="#dc2626" />
      <Label x={287} y={182} color="#dc2626">E</Label>
    </IllustrationSvg>
  );
}

export function MassDefectBindingEnergyIllustration() {
  return (
    <IllustrationSvg label="質量欠損と結合エネルギーの模式図">
      <rect x="70" y="70" width="95" height="70" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <Label x={84} y={106}>核子の質量和</Label>
      <Arrow x1={170} y1={105} x2={215} y2={105} />
      <rect x="220" y="70" width="80" height="70" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <Label x={238} y={106}>原子核</Label>
      <Label x={130} y={45}>Δm</Label>
      <Label x={112} y={175}>E = Δmc²</Label>
    </IllustrationSvg>
  );
}
