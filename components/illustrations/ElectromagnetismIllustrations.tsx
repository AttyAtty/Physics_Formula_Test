import { Arrow, IllustrationSvg, Label } from "@/components/illustrations/IllustrationBase";

export function CoulombsLawIllustration() {
  return (
    <IllustrationSvg label="クーロンの法則の模式図">
      <circle cx="105" cy="105" r="24" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <circle cx="255" cy="105" r="24" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Label x={96} y={111}>q_1</Label>
      <Label x={246} y={111}>q_2</Label>
      <Arrow x1={130} y1={105} x2={178} y2={105} color="#dc2626" />
      <Arrow x1={230} y1={105} x2={182} y2={105} />
      <line x1="105" y1="145" x2="255" y2="145" stroke="#64748b" strokeWidth="2" />
      <Label x={173} y={163}>r</Label>
    </IllustrationSvg>
  );
}

export function ElectricFieldIllustration() {
  return (
    <IllustrationSvg label="電場の模式図">
      <circle cx="180" cy="105" r="20" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <Label x={174} y={111}>Q</Label>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return <Arrow key={deg} x1={180 + 28 * Math.cos(rad)} y1={105 + 28 * Math.sin(rad)} x2={180 + 82 * Math.cos(rad)} y2={105 + 82 * Math.sin(rad)} />;
      })}
      <Label x={232} y={52}>E</Label>
    </IllustrationSvg>
  );
}

export function ElectricPotentialIllustration() {
  return (
    <IllustrationSvg label="電位の模式図">
      <rect x="70" y="50" width="80" height="110" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <rect x="230" y="50" width="80" height="110" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Label x={88} y={105}>高V</Label>
      <Label x={248} y={105}>低V</Label>
      <Arrow x1={155} y1={105} x2={225} y2={105} />
      <Label x={172} y={92}>E</Label>
      <Label x={158} y={145}>V = Ed</Label>
    </IllustrationSvg>
  );
}

export function CapacitorIllustration() {
  return (
    <IllustrationSvg label="コンデンサーの模式図">
      <line x1="145" y1="55" x2="145" y2="155" stroke="#2563eb" strokeWidth="7" />
      <line x1="215" y1="55" x2="215" y2="155" stroke="#dc2626" strokeWidth="7" />
      <Label x={120} y={48}>-Q</Label>
      <Label x={220} y={48}>+Q</Label>
      <Arrow x1={153} y1={105} x2={207} y2={105} />
      <Label x={173} y={93}>E</Label>
      <Label x={142} y={180}>C = Q/V</Label>
    </IllustrationSvg>
  );
}

export function ElectricCurrentIllustration() {
  return (
    <IllustrationSvg label="電流の模式図">
      <path d="M65 105 H295" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
      <Arrow x1={100} y1={105} x2={170} y2={105} />
      <Arrow x1={190} y1={105} x2={260} y2={105} />
      <Label x={172} y={88}>I</Label>
      {[115, 150, 210, 245].map((x) => <circle key={x} cx={x} cy="105" r="5" fill="#f8fafc" />)}
      <Label x={132} y={150}>I = Q/t</Label>
    </IllustrationSvg>
  );
}

export function OhmsLawIllustration() {
  return (
    <IllustrationSvg label="オームの法則の模式図">
      <rect x="145" y="84" width="70" height="38" rx="5" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <path d="M70 105 H145 M215 105 H290 M70 105 V150 H290 V105" fill="none" stroke="#64748b" strokeWidth="3" />
      <circle cx="70" cy="105" r="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <Label x={168} y={108}>R</Label>
      <Arrow x1={95} y1={75} x2={150} y2={75} />
      <Label x={112} y={63}>I</Label>
      <Label x={146} y={175}>V = RI</Label>
    </IllustrationSvg>
  );
}

export function ResistorConnectionsIllustration() {
  return (
    <IllustrationSvg label="抵抗の接続の模式図">
      <rect x="95" y="55" width="45" height="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <rect x="160" y="55" width="45" height="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <line x1="55" y1="67" x2="95" y2="67" stroke="#64748b" strokeWidth="3" />
      <line x1="140" y1="67" x2="160" y2="67" stroke="#64748b" strokeWidth="3" />
      <line x1="205" y1="67" x2="245" y2="67" stroke="#64748b" strokeWidth="3" />
      <Label x={257} y={72}>直列</Label>
      <rect x="110" y="120" width="45" height="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <rect x="205" y="120" width="45" height="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <path d="M70 132 H110 M155 132 H205 M250 132 H290 M90 132 V102 H270 V132 M90 132 V162 H270 V132" fill="none" stroke="#64748b" strokeWidth="3" />
      <Label x={132} y={185}>並列</Label>
    </IllustrationSvg>
  );
}

export function JouleHeatIllustration() {
  return (
    <IllustrationSvg label="ジュール熱の模式図">
      <rect x="135" y="92" width="90" height="38" rx="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <path d="M55 111 H135 M225 111 H305" stroke="#64748b" strokeWidth="4" />
      <Arrow x1={75} y1={78} x2={130} y2={78} />
      <Label x={96} y={66}>I</Label>
      {[150, 180, 210].map((x) => <path key={x} d={`M${x} 82 C${x - 8} 65 ${x + 8} 58 ${x} 42`} fill="none" stroke="#f97316" strokeWidth="2" />)}
      <Label x={135} y={165}>Q = I^2Rt</Label>
    </IllustrationSvg>
  );
}

export function ElectricPowerIllustration() {
  return (
    <IllustrationSvg label="電力の模式図">
      <circle cx="180" cy="92" r="28" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <path d="M160 92 H200 M180 72 V112" stroke="#f59e0b" strokeWidth="3" />
      <path d="M70 92 H152 M208 92 H290 M70 92 V150 H290 V92" fill="none" stroke="#64748b" strokeWidth="3" />
      <Label x={142} y={165}>P = IV</Label>
    </IllustrationSvg>
  );
}

export function MagneticFieldIllustration() {
  return (
    <IllustrationSvg label="磁場の模式図">
      <rect x="85" y="82" width="65" height="45" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <rect x="210" y="82" width="65" height="45" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Label x={112} y={108}>N</Label>
      <Label x={238} y={108}>S</Label>
      {[60, 90, 120].map((y) => <Arrow key={y} x1={152} y1={y} x2={208} y2={y} />)}
      <Label x={168} y={48}>磁力線 B</Label>
    </IllustrationSvg>
  );
}

export function ForceOnCurrentIllustration() {
  return (
    <IllustrationSvg label="電流が磁場から受ける力の模式図">
      {[75, 115, 155, 195, 235, 275].map((x) => <text key={x} x={x} y="82" fontSize="20" fill="#64748b">×</text>)}
      <line x1="95" y1="125" x2="260" y2="125" stroke="#dc2626" strokeWidth="5" />
      <Arrow x1={110} y1={125} x2={170} y2={125} color="#dc2626" />
      <Label x={130} y={112} color="#dc2626">I</Label>
      <Arrow x1={180} y1={125} x2={180} y2={55} />
      <Label x={190} y={88}>F</Label>
      <Label x={230} y={82}>B</Label>
    </IllustrationSvg>
  );
}

export function LorentzForceIllustration() {
  return (
    <IllustrationSvg label="ローレンツ力の模式図">
      {[75, 115, 155, 195, 235, 275].map((x) => <text key={x} x={x} y="70" fontSize="20" fill="#64748b">×</text>)}
      <circle cx="145" cy="125" r="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <Arrow x1={156} y1={125} x2={230} y2={125} color="#dc2626" />
      <Arrow x1={145} y1={115} x2={145} y2={55} />
      <Label x={190} y={112} color="#dc2626">v</Label>
      <Label x={155} y={88}>F</Label>
      <Label x={245} y={70}>B</Label>
    </IllustrationSvg>
  );
}

export function ElectromagneticInductionIllustration() {
  return (
    <IllustrationSvg label="電磁誘導の模式図">
      <rect x="205" y="70" width="75" height="70" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
      <rect x="75" y="85" width="65" height="40" rx="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <Label x={93} y={110}>N</Label>
      <Arrow x1={142} y1={105} x2={198} y2={105} />
      <path d="M215 82 C240 60 270 82 248 103 C270 125 240 148 215 126" fill="none" stroke="#0f766e" strokeWidth="3" />
      <Label x={205} y={160}>V = -N ΔΦ/Δt</Label>
    </IllustrationSvg>
  );
}

export function LenzsLawIllustration() {
  return (
    <IllustrationSvg label="レンツの法則の模式図">
      <rect x="132" y="58" width="96" height="92" rx="10" fill="none" stroke="#64748b" strokeWidth="3" />
      <path d="M180 55 C230 70 230 138 180 153 C130 138 130 70 180 55" fill="none" stroke="#0f766e" strokeWidth="3" />
      <Arrow x1={90} y1={104} x2={130} y2={104} color="#dc2626" />
      <Label x={58} y={96} color="#dc2626">磁石接近</Label>
      <Label x={205} y={102}>変化を妨げる向き</Label>
    </IllustrationSvg>
  );
}

export function AlternatingCurrentIllustration() {
  return (
    <IllustrationSvg label="交流の模式図">
      <line x1="45" y1="105" x2="320" y2="105" stroke="#64748b" strokeWidth="2" />
      <line x1="60" y1="40" x2="60" y2="165" stroke="#64748b" strokeWidth="2" />
      <path d="M60 105 C90 45 120 45 150 105 S210 165 240 105 S285 45 320 105" fill="none" stroke="#0f766e" strokeWidth="3" />
      <Label x={170} y={35}>V = V_0 sinωt</Label>
    </IllustrationSvg>
  );
}

export function ReactanceIllustration() {
  return (
    <IllustrationSvg label="リアクタンスの模式図">
      <path d="M45 95 H95 C105 75 120 115 130 95 C140 75 155 115 165 95 H190" fill="none" stroke="#64748b" strokeWidth="3" />
      <line x1="230" y1="65" x2="230" y2="125" stroke="#64748b" strokeWidth="4" />
      <line x1="250" y1="65" x2="250" y2="125" stroke="#64748b" strokeWidth="4" />
      <line x1="190" y1="95" x2="230" y2="95" stroke="#64748b" strokeWidth="3" />
      <line x1="250" y1="95" x2="310" y2="95" stroke="#64748b" strokeWidth="3" />
      <Label x={80} y={140}>X_L = ωL</Label>
      <Label x={220} y={140}>X_C = 1/ωC</Label>
    </IllustrationSvg>
  );
}

export function RlcCircuitIllustration() {
  return (
    <IllustrationSvg label="RLC回路の模式図">
      <path d="M55 100 H95" stroke="#64748b" strokeWidth="3" />
      <rect x="95" y="82" width="45" height="36" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <path d="M140 100 H165 C172 80 184 120 191 100 C198 80 210 120 217 100 H235" fill="none" stroke="#64748b" strokeWidth="3" />
      <line x1="255" y1="70" x2="255" y2="130" stroke="#64748b" strokeWidth="4" />
      <line x1="275" y1="70" x2="275" y2="130" stroke="#64748b" strokeWidth="4" />
      <path d="M235 100 H255 M275 100 H315 M55 100 V155 H315 V100" fill="none" stroke="#64748b" strokeWidth="3" />
      <Label x={105} y={76}>R</Label>
      <Label x={182} y={76}>L</Label>
      <Label x={258} y={62}>C</Label>
      <Label x={115} y={182}>Z = √(R² + (X_L - X_C)²)</Label>
    </IllustrationSvg>
  );
}
