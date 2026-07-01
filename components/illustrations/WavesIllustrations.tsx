import { Arrow, IllustrationSvg, Label } from "@/components/illustrations/IllustrationBase";

function SineWave({ y = 102 }: { y?: number }) {
  return <path d={`M35 ${y} C65 48 95 48 125 ${y} S185 156 215 ${y} S275 48 325 ${y}`} fill="none" stroke="#0f766e" strokeWidth="3" />;
}

export function WaveBasicIllustration() {
  return (
    <IllustrationSvg label="波の基本式の模式図">
      <SineWave />
      <line x1="65" y1="162" x2="185" y2="162" stroke="#64748b" strokeWidth="2" />
      <Label x={112} y={182}>λ</Label>
      <line x1="125" y1="102" x2="125" y2="55" stroke="#dc2626" strokeWidth="2" />
      <Label x={132} y={75} color="#dc2626">A</Label>
      <Arrow x1={245} y1={42} x2={315} y2={42} />
      <Label x={268} y={32}>進行方向</Label>
    </IllustrationSvg>
  );
}

export function TransverseLongitudinalWaveIllustration() {
  return (
    <IllustrationSvg label="横波と縦波の模式図">
      <SineWave y={70} />
      <Arrow x1={78} y1={96} x2={78} y2={52} color="#dc2626" />
      <Label x={35} y={35}>横波</Label>
      <line x1="45" y1="145" x2="315" y2="145" stroke="#94a3b8" strokeWidth="2" />
      {[70, 88, 122, 162, 180, 214, 254, 272].map((x) => (
        <circle key={x} cx={x} cy="145" r="5" fill="#f59e0b" />
      ))}
      <Arrow x1={205} y1={170} x2={255} y2={170} />
      <Label x={35} y={132}>縦波</Label>
    </IllustrationSvg>
  );
}

export function SuperpositionIllustration() {
  return (
    <IllustrationSvg label="重ね合わせの原理の模式図">
      <path d="M40 75 C80 35 120 35 160 75" fill="none" stroke="#2563eb" strokeWidth="3" />
      <path d="M90 105 C130 65 170 65 210 105" fill="none" stroke="#dc2626" strokeWidth="3" />
      <path d="M190 140 C230 70 275 70 320 140" fill="none" stroke="#0f766e" strokeWidth="4" />
      <Label x={54} y={48} color="#2563eb">y_1</Label>
      <Label x={105} y={78} color="#dc2626">y_2</Label>
      <Label x={225} y={72} color="#0f766e">y_1 + y_2</Label>
    </IllustrationSvg>
  );
}

export function StandingWaveIllustration() {
  return (
    <IllustrationSvg label="定常波の模式図">
      <line x1="45" y1="105" x2="315" y2="105" stroke="#64748b" strokeWidth="2" />
      <path d="M45 105 C90 35 135 35 180 105 S270 175 315 105" fill="none" stroke="#0f766e" strokeWidth="3" />
      {[45, 180, 315].map((x) => <circle key={x} cx={x} cy="105" r="5" fill="#dc2626" />)}
      <Label x={39} y={128} color="#dc2626">節</Label>
      <Label x={104} y={42}>腹</Label>
    </IllustrationSvg>
  );
}

export function StringNaturalVibrationIllustration() {
  return (
    <IllustrationSvg label="弦の固有振動の模式図">
      <line x1="55" y1="50" x2="55" y2="155" stroke="#64748b" strokeWidth="4" />
      <line x1="305" y1="50" x2="305" y2="155" stroke="#64748b" strokeWidth="4" />
      <path d="M55 105 C118 40 242 40 305 105" fill="none" stroke="#0f766e" strokeWidth="3" />
      <path d="M55 105 C118 170 242 170 305 105" fill="none" stroke="#0f766e" strokeWidth="2" opacity="0.5" />
      <Label x={165} y={35}>L</Label>
      <line x1="55" y1="178" x2="305" y2="178" stroke="#64748b" strokeWidth="2" />
    </IllustrationSvg>
  );
}

export function AirColumnResonanceIllustration() {
  return (
    <IllustrationSvg label="気柱の共鳴の模式図">
      <rect x="70" y="55" width="95" height="105" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <path d="M118 58 C90 92 90 122 118 157" fill="none" stroke="#0f766e" strokeWidth="3" />
      <Label x={86} y={42}>開管</Label>
      <rect x="215" y="55" width="95" height="105" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <line x1="215" y1="160" x2="310" y2="160" stroke="#64748b" strokeWidth="6" />
      <path d="M262 58 C235 93 235 122 262 156" fill="none" stroke="#dc2626" strokeWidth="3" />
      <Label x={232} y={42}>閉管</Label>
    </IllustrationSvg>
  );
}

export function SoundElementsIllustration() {
  return (
    <IllustrationSvg label="音の三要素の模式図">
      <path d="M45 70 C70 35 95 35 120 70 S170 105 195 70" fill="none" stroke="#0f766e" strokeWidth="3" />
      <path d="M45 145 C60 125 75 125 90 145 S120 165 135 145 S165 125 180 145 S210 165 225 145" fill="none" stroke="#dc2626" strokeWidth="3" />
      <Label x={215} y={70}>大きい振幅</Label>
      <Label x={235} y={145}>高い振動数</Label>
    </IllustrationSvg>
  );
}

export function DopplerEffectIllustration() {
  return (
    <IllustrationSvg label="ドップラー効果の模式図">
      {[34, 58, 84, 112].map((r) => <circle key={r} cx="155" cy="102" r={r} fill="none" stroke="#94a3b8" strokeWidth="2" />)}
      <circle cx="155" cy="102" r="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <Arrow x1={166} y1={102} x2={250} y2={102} />
      <Label x={188} y={88}>音源の移動</Label>
      <circle cx="285" cy="102" r="9" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <Label x={275} y={130}>観測者</Label>
    </IllustrationSvg>
  );
}

export function ReflectionRefractionIllustration() {
  return (
    <IllustrationSvg label="反射と屈折の模式図">
      <line x1="45" y1="105" x2="315" y2="105" stroke="#64748b" strokeWidth="3" />
      <line x1="180" y1="35" x2="180" y2="175" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />
      <Arrow x1={95} y1={45} x2={172} y2={100} color="#dc2626" />
      <Arrow x1={182} y1={100} x2={250} y2={48} />
      <Arrow x1={184} y1={110} x2={248} y2={165} />
      <Label x={100} y={38}>入射</Label>
      <Label x={238} y={42}>反射</Label>
      <Label x={250} y={170}>屈折</Label>
    </IllustrationSvg>
  );
}

export function InterferenceIllustration() {
  return (
    <IllustrationSvg label="干渉の模式図">
      {[20, 40, 60].map((r) => (
        <g key={r}>
          <circle cx="115" cy="105" r={r} fill="none" stroke="#2563eb" strokeWidth="2" />
          <circle cx="235" cy="105" r={r} fill="none" stroke="#dc2626" strokeWidth="2" />
        </g>
      ))}
      <circle cx="115" cy="105" r="5" fill="#2563eb" />
      <circle cx="235" cy="105" r="5" fill="#dc2626" />
      <Label x={150} y={40}>強め合い・弱め合い</Label>
    </IllustrationSvg>
  );
}

export function LightInterferenceIllustration() {
  return (
    <IllustrationSvg label="光の干渉の模式図">
      {[55, 85, 115, 145, 175].map((x, i) => (
        <rect key={x} x={x} y="45" width="16" height="110" fill={i % 2 === 0 ? "#fde68a" : "#e2e8f0"} />
      ))}
      <Label x={45} y={178}>明</Label>
      <Label x={78} y={178}>暗</Label>
      <Arrow x1={230} y1={70} x2={300} y2={70} />
      <Arrow x1={230} y1={135} x2={300} y2={135} />
      <Label x={235} y={42}>経路差 Δ</Label>
    </IllustrationSvg>
  );
}

export function YoungsExperimentIllustration() {
  return (
    <IllustrationSvg label="ヤングの実験の模式図">
      <line x1="105" y1="45" x2="105" y2="160" stroke="#64748b" strokeWidth="5" />
      <line x1="250" y1="35" x2="250" y2="170" stroke="#64748b" strokeWidth="3" />
      <circle cx="105" cy="82" r="4" fill="#ffffff" />
      <circle cx="105" cy="122" r="4" fill="#ffffff" />
      <line x1="109" y1="82" x2="250" y2="70" stroke="#0f766e" strokeWidth="2" />
      <line x1="109" y1="122" x2="250" y2="130" stroke="#0f766e" strokeWidth="2" />
      <Label x={70} y={30}>二重スリット</Label>
      <Label x={260} y={105}>スクリーン</Label>
      <Label x={170} y={185}>x = mLλ/d</Label>
    </IllustrationSvg>
  );
}

export function ThinFilmInterferenceIllustration() {
  return (
    <IllustrationSvg label="薄膜干渉の模式図">
      <rect x="100" y="85" width="160" height="48" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" opacity="0.75" />
      <Arrow x1={145} y1={35} x2={170} y2={82} color="#dc2626" />
      <Arrow x1={170} y1={86} x2={125} y2={45} />
      <Arrow x1={190} y1={132} x2={240} y2={165} />
      <Label x={270} y={112}>薄膜</Label>
      <Label x={92} y={150}>2nd</Label>
    </IllustrationSvg>
  );
}

export function DiffractionGratingIllustration() {
  return (
    <IllustrationSvg label="回折格子の模式図">
      {[105, 120, 135, 150, 165].map((x) => <line key={x} x1={x} y1="45" x2={x} y2="160" stroke="#64748b" strokeWidth="3" />)}
      <Arrow x1={50} y1={102} x2={98} y2={102} color="#dc2626" />
      <Arrow x1={170} y1={102} x2={270} y2={62} />
      <Arrow x1={170} y1={102} x2={285} y2={102} />
      <Arrow x1={170} y1={102} x2={270} y2={142} />
      <Label x={205} y={42}>d sinθ = mλ</Label>
    </IllustrationSvg>
  );
}

export function LensIllustration() {
  return (
    <IllustrationSvg label="レンズの模式図">
      <path d="M180 35 C205 70 205 130 180 165 C155 130 155 70 180 35" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <line x1="45" y1="100" x2="315" y2="100" stroke="#94a3b8" strokeWidth="2" />
      <line x1="85" y1="55" x2="85" y2="145" stroke="#dc2626" strokeWidth="3" />
      <line x1="85" y1="55" x2="260" y2="126" stroke="#0f766e" strokeWidth="2" />
      <line x1="85" y1="145" x2="260" y2="74" stroke="#0f766e" strokeWidth="2" />
      <line x1="260" y1="72" x2="260" y2="128" stroke="#64748b" strokeWidth="3" />
      <Label x={172} y={185}>1/a + 1/b = 1/f</Label>
    </IllustrationSvg>
  );
}
