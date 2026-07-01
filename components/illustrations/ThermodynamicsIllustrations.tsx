import { Arrow, IllustrationSvg, Label } from "@/components/illustrations/IllustrationBase";

function Cylinder({ pistonX = 220 }: { pistonX?: number }) {
  return (
    <>
      <rect x="90" y="65" width="170" height="90" rx="8" fill="#fff7ed" stroke="#c2410c" strokeWidth="2" />
      <line x1={pistonX} y1="65" x2={pistonX} y2="155" stroke="#64748b" strokeWidth="6" />
      <circle cx="128" cy="92" r="4" fill="#ea580c" />
      <circle cx="158" cy="125" r="4" fill="#ea580c" />
      <circle cx="190" cy="100" r="4" fill="#ea580c" />
      <Label x={112} y={178}>p, V, T</Label>
    </>
  );
}

export function HeatAndTemperatureIllustration() {
  return (
    <IllustrationSvg label="熱と温度の模式図">
      <rect x="55" y="80" width="80" height="70" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <rect x="230" y="80" width="80" height="70" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Label x={76} y={118} color="#dc2626">高温</Label>
      <Label x={252} y={118} color="#2563eb">低温</Label>
      <Arrow x1={142} y1={115} x2={222} y2={115} />
      <Label x={174} y={100} color="#0f766e">Q</Label>
    </IllustrationSvg>
  );
}

export function HeatCapacityIllustration() {
  return (
    <IllustrationSvg label="熱容量と比熱の模式図">
      <rect x="135" y="92" width="90" height="58" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <Arrow x1={85} y1={118} x2={128} y2={118} color="#dc2626" />
      <Label x={92} y={103} color="#dc2626">Q</Label>
      <Arrow x1={235} y1={136} x2={285} y2={84} />
      <Label x={246} y={80} color="#0f766e">ΔT</Label>
      <Label x={138} y={50}>Q = mcΔT</Label>
    </IllustrationSvg>
  );
}

export function HeatConservationIllustration() {
  return (
    <IllustrationSvg label="熱量保存の模式図">
      <rect x="45" y="90" width="90" height="55" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <rect x="225" y="90" width="90" height="55" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Arrow x1={138} y1={118} x2={218} y2={118} />
      <Label x={70} y={80} color="#dc2626">失う熱</Label>
      <Label x={244} y={80} color="#2563eb">得る熱</Label>
      <Label x={130} y={170}>Q_in + Q_out = 0</Label>
    </IllustrationSvg>
  );
}

export function IdealGasLawIllustration() {
  return (
    <IllustrationSvg label="気体の状態方程式の模式図">
      <Cylinder />
      <Arrow x1={220} y1={45} x2={220} y2={63} color="#dc2626" />
      <Label x={230} y={57} color="#dc2626">p</Label>
      <Label x={125} y={50}>pV = nRT</Label>
    </IllustrationSvg>
  );
}

export function BoyleCharlesLawIllustration() {
  return (
    <IllustrationSvg label="ボイル・シャルルの法則の模式図">
      <line x1="62" y1="152" x2="155" y2="152" stroke="#64748b" strokeWidth="2" />
      <line x1="62" y1="152" x2="62" y2="62" stroke="#64748b" strokeWidth="2" />
      <path d="M70 72 C95 95 120 125 148 145" fill="none" stroke="#0f766e" strokeWidth="3" />
      <Label x={48} y={58}>p</Label>
      <Label x={148} y={170}>V</Label>
      <line x1="210" y1="152" x2="310" y2="152" stroke="#64748b" strokeWidth="2" />
      <line x1="210" y1="152" x2="210" y2="62" stroke="#64748b" strokeWidth="2" />
      <line x1="218" y1="142" x2="300" y2="75" stroke="#dc2626" strokeWidth="3" />
      <Label x={196} y={58}>V</Label>
      <Label x={300} y={170}>T</Label>
      <Label x={128} y={35}>pV / T = 一定</Label>
    </IllustrationSvg>
  );
}

export function MolecularKineticTheoryIllustration() {
  return (
    <IllustrationSvg label="気体分子運動論の模式図">
      <rect x="70" y="50" width="220" height="110" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      {[90, 130, 170, 220, 260].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy={80 + (index % 3) * 28} r="6" fill="#ea580c" />
          <Arrow x1={x - 12} y1={80 + (index % 3) * 28} x2={x + 18} y2={72 + (index % 3) * 28} />
        </g>
      ))}
      <Label x={88} y={185}>平均運動エネルギー ∝ T</Label>
    </IllustrationSvg>
  );
}

export function InternalEnergyIllustration() {
  return (
    <IllustrationSvg label="内部エネルギーの模式図">
      <rect x="75" y="55" width="210" height="110" rx="8" fill="#fff7ed" stroke="#c2410c" strokeWidth="2" />
      {[115, 145, 185, 220, 250].map((x, i) => (
        <circle key={x} cx={x} cy={88 + (i % 2) * 35} r="8" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
      ))}
      <Label x={105} y={42}>U = 3/2 nRT</Label>
      <Label x={118} y={185}>分子の運動の合計</Label>
    </IllustrationSvg>
  );
}

export function FirstLawIllustration() {
  return (
    <IllustrationSvg label="熱力学第一法則の模式図">
      <rect x="135" y="75" width="90" height="70" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <Arrow x1={78} y1={110} x2={128} y2={110} color="#dc2626" />
      <Label x={88} y={95} color="#dc2626">Q</Label>
      <Arrow x1={275} y1={110} x2={232} y2={110} />
      <Label x={260} y={95} color="#0f766e">W</Label>
      <Label x={147} y={116}>ΔU</Label>
      <Label x={118} y={175}>ΔU = Q + W</Label>
    </IllustrationSvg>
  );
}

export function GasWorkIllustration() {
  return (
    <IllustrationSvg label="気体のする仕事の模式図">
      <Cylinder pistonX={205} />
      <Arrow x1={206} y1={110} x2={266} y2={110} />
      <Label x={232} y={98} color="#0f766e">ΔV</Label>
      <Label x={118} y={42}>W = -pΔV</Label>
    </IllustrationSvg>
  );
}

export function IsochoricProcessIllustration() {
  return (
    <IllustrationSvg label="定積変化の模式図">
      <rect x="110" y="55" width="140" height="110" rx="8" fill="#fff7ed" stroke="#c2410c" strokeWidth="3" />
      <Label x={135} y={100}>V 一定</Label>
      <Label x={150} y={130}>W = 0</Label>
      <Arrow x1={70} y1={110} x2={103} y2={110} color="#dc2626" />
      <Label x={75} y={95} color="#dc2626">Q</Label>
    </IllustrationSvg>
  );
}

export function IsobaricProcessIllustration() {
  return (
    <IllustrationSvg label="定圧変化の模式図">
      <Cylinder pistonX={198} />
      <Arrow x1={198} y1={110} x2={258} y2={110} />
      <Label x={214} y={96}>p 一定</Label>
      <Label x={120} y={42}>W = -pΔV</Label>
    </IllustrationSvg>
  );
}

export function IsothermalProcessIllustration() {
  return (
    <IllustrationSvg label="等温変化の模式図">
      <Cylinder pistonX={210} />
      <Label x={135} y={42}>T 一定</Label>
      <Label x={132} y={182}>ΔU = 0</Label>
      <path d="M80 170 C120 190 230 190 280 170" fill="none" stroke="#dc2626" strokeWidth="3" />
      <Label x={105} y={195} color="#dc2626">熱浴</Label>
    </IllustrationSvg>
  );
}

export function AdiabaticProcessIllustration() {
  return (
    <IllustrationSvg label="断熱変化の模式図">
      <rect x="90" y="60" width="180" height="100" rx="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="4" />
      <line x1="120" y1="55" x2="105" y2="35" stroke="#dc2626" strokeWidth="3" />
      <line x1="105" y1="55" x2="120" y2="35" stroke="#dc2626" strokeWidth="3" />
      <Label x={135} y={112}>Q = 0</Label>
      <Label x={112} y={185}>熱の出入りなし</Label>
    </IllustrationSvg>
  );
}

export function HeatEngineEfficiencyIllustration() {
  return (
    <IllustrationSvg label="熱機関と熱効率の模式図">
      <rect x="120" y="75" width="120" height="55" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <Label x={154} y={108}>熱機関</Label>
      <rect x="118" y="25" width="124" height="30" rx="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <rect x="118" y="155" width="124" height="30" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Label x={142} y={45}>高温熱源</Label>
      <Label x={142} y={175}>低温熱源</Label>
      <Arrow x1={180} y1={58} x2={180} y2={73} color="#dc2626" />
      <Arrow x1={180} y1={132} x2={180} y2={152} />
      <Arrow x1={242} y1={102} x2={305} y2={102} />
      <Label x={188} y={70} color="#dc2626">Q_in</Label>
      <Label x={188} y={148}>Q_out</Label>
      <Label x={275} y={90}>W</Label>
    </IllustrationSvg>
  );
}
