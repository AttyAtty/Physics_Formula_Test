import CircularMotionIllustration from "@/components/illustrations/CircularMotionIllustration";
import {
  AtomicNucleusIllustration,
  BohrModelIllustration,
  HalfLifeIllustration,
  HydrogenEnergyLevelIllustration,
  MassDefectBindingEnergyIllustration,
  MatterWaveIllustration,
  NuclearReactionIllustration,
  PhotoelectricEffectIllustration,
  PhotonIllustration,
  RadioactiveDecayIllustration,
} from "@/components/illustrations/AtomicIllustrations";
import {
  AlternatingCurrentIllustration,
  CapacitorIllustration,
  CoulombsLawIllustration,
  ElectricCurrentIllustration,
  ElectricFieldIllustration,
  ElectricPotentialIllustration,
  ElectricPowerIllustration,
  ElectromagneticInductionIllustration,
  ForceOnCurrentIllustration,
  JouleHeatIllustration,
  LenzsLawIllustration,
  LorentzForceIllustration,
  MagneticFieldIllustration,
  OhmsLawIllustration,
  ReactanceIllustration,
  ResistorConnectionsIllustration,
  RlcCircuitIllustration,
} from "@/components/illustrations/ElectromagnetismIllustrations";
import EnergyConservationIllustration from "@/components/illustrations/EnergyConservationIllustration";
import ForceBalanceIllustration from "@/components/illustrations/ForceBalanceIllustration";
import FreeFallIllustration from "@/components/illustrations/FreeFallIllustration";
import GravitationIllustration from "@/components/illustrations/GravitationIllustration";
import ImpulseIllustration from "@/components/illustrations/ImpulseIllustration";
import KineticEnergyIllustration from "@/components/illustrations/KineticEnergyIllustration";
import MomentumIllustration from "@/components/illustrations/MomentumIllustration";
import NewtonsSecondLawIllustration from "@/components/illustrations/NewtonsSecondLawIllustration";
import PotentialEnergyIllustration from "@/components/illustrations/PotentialEnergyIllustration";
import RelativeVelocityIllustration from "@/components/illustrations/RelativeVelocityIllustration";
import RestitutionIllustration from "@/components/illustrations/RestitutionIllustration";
import SimpleHarmonicMotionIllustration from "@/components/illustrations/SimpleHarmonicMotionIllustration";
import {
  AdiabaticProcessIllustration,
  BoyleCharlesLawIllustration,
  FirstLawIllustration,
  GasWorkIllustration,
  HeatAndTemperatureIllustration,
  HeatCapacityIllustration,
  HeatConservationIllustration,
  HeatEngineEfficiencyIllustration,
  IdealGasLawIllustration,
  InternalEnergyIllustration,
  IsobaricProcessIllustration,
  IsochoricProcessIllustration,
  IsothermalProcessIllustration,
  MolecularKineticTheoryIllustration,
} from "@/components/illustrations/ThermodynamicsIllustrations";
import UniformAccelerationIllustration from "@/components/illustrations/UniformAccelerationIllustration";
import {
  AirColumnResonanceIllustration,
  DiffractionGratingIllustration,
  DopplerEffectIllustration,
  LensIllustration,
  LightInterferenceIllustration,
  ReflectionRefractionIllustration,
  SoundElementsIllustration,
  StandingWaveIllustration,
  StringNaturalVibrationIllustration,
  SuperpositionIllustration,
  ThinFilmInterferenceIllustration,
  TransverseLongitudinalWaveIllustration,
  WaveBasicIllustration,
  YoungsExperimentIllustration,
  InterferenceIllustration,
} from "@/components/illustrations/WavesIllustrations";
import WorkIllustration from "@/components/illustrations/WorkIllustration";

type IllustrationEntry = {
  title: string;
  caption: string;
  Illustration: () => React.ReactNode;
};

const illustrations: Record<string, IllustrationEntry> = {
  "relative-velocity": {
    title: "相対速度の見方",
    caption:
      "それぞれの速度を比べることで、片方から見たもう一方の動きを考えます。",
    Illustration: RelativeVelocityIllustration,
  },
  "uniform-acceleration": {
    title: "速度が一定の割合で変化する運動",
    caption:
      "速度矢印が時間とともに長くなるほど、物体は加速していることを表します。",
    Illustration: UniformAccelerationIllustration,
  },
  "falling-motion": {
    title: "重力による落下",
    caption:
      "重力加速度 g によって、落下中の速度は下向きに大きくなっていきます。",
    Illustration: FreeFallIllustration,
  },
  "equation-of-motion": {
    title: "力が加速度を生む",
    caption: "物体に合力 F がはたらくと、質量 m に応じた加速度 a が生じます。",
    Illustration: NewtonsSecondLawIllustration,
  },
  "force-equilibrium": {
    title: "合力が0の状態",
    caption:
      "上向きの力と下向きの力、左右の力がつり合うと、物体には合力が働きません。",
    Illustration: ForceBalanceIllustration,
  },
  work: {
    title: "力と変位の向き",
    caption:
      "仕事は力と変位の向きがそろうほど大きくなり、斜めの力では cosθ が効きます。",
    Illustration: WorkIllustration,
  },
  "kinetic-energy": {
    title: "運動している物体のエネルギー",
    caption: "質量が大きいほど、また速さが大きいほど運動エネルギーは大きくなります。",
    Illustration: KineticEnergyIllustration,
  },
  "potential-energy": {
    title: "高さに蓄えられるエネルギー",
    caption: "基準面から高い位置にあるほど、重力による位置エネルギーは大きくなります。",
    Illustration: PotentialEnergyIllustration,
  },
  "mechanical-energy": {
    title: "位置エネルギーと運動エネルギーの交換",
    caption:
      "高い位置では位置エネルギーが大きく、低い位置では速さが増えて運動エネルギーが大きくなります。",
    Illustration: EnergyConservationIllustration,
  },
  momentum: {
    title: "運動の勢い",
    caption: "運動量 p は質量 m と速度 v の積で、衝突前後の運動を比べるときに使います。",
    Illustration: MomentumIllustration,
  },
  impulse: {
    title: "短時間にはたらく力の効果",
    caption: "力積 I は力 F と接触時間 Δt の積で、運動量の変化につながります。",
    Illustration: ImpulseIllustration,
  },
  "coefficient-of-restitution": {
    title: "衝突前後の相対速度の比",
    caption: "反発係数 e は、衝突後の離れる速さが衝突前の近づく速さの何倍かを表します。",
    Illustration: RestitutionIllustration,
  },
  "circular-motion": {
    title: "中心向きの力で曲がる運動",
    caption: "速度は接線方向、加速度や向心力は円の中心向きにはたらきます。",
    Illustration: CircularMotionIllustration,
  },
  "simple-harmonic-motion": {
    title: "つり合い位置へ戻ろうとする運動",
    caption: "変位 x が大きいほど、つり合い位置へ戻す復元力 F = -kx も大きくなります。",
    Illustration: SimpleHarmonicMotionIllustration,
  },
  "universal-gravitation": {
    title: "質量どうしが引き合う力",
    caption: "2つの物体の間には距離 r の2乗に反比例する万有引力がはたらきます。",
    Illustration: GravitationIllustration,
  },
  "heat-and-temperature": {
    title: "温度差があると熱が移動する",
    caption: "高温の物体から低温の物体へ熱 Q が移動します。",
    Illustration: HeatAndTemperatureIllustration,
  },
  "heat-capacity": {
    title: "熱を加えると温度が上がる",
    caption: "同じ熱量でも、質量や比熱が大きい物体ほど温度は上がりにくくなります。",
    Illustration: HeatCapacityIllustration,
  },
  "heat-conservation": {
    title: "失った熱と得た熱を比べる",
    caption: "外へ熱が逃げなければ、高温物体が失った熱を低温物体が受け取ります。",
    Illustration: HeatConservationIllustration,
  },
  "ideal-gas-law": {
    title: "気体の状態を決める量",
    caption: "シリンダー内の気体は、圧力 p、体積 V、温度 T で状態を表します。",
    Illustration: IdealGasLawIllustration,
  },
  "boyle-charles-law": {
    title: "気体の圧力・体積・温度の関係",
    caption: "一定量の気体では、p、V、T が互いに関係しながら変化します。",
    Illustration: BoyleCharlesLawIllustration,
  },
  "molecular-kinetic-theory": {
    title: "分子の運動が温度を表す",
    caption: "気体分子が速く動くほど、気体の温度は高くなります。",
    Illustration: MolecularKineticTheoryIllustration,
  },
  "internal-energy": {
    title: "分子の運動エネルギーの合計",
    caption: "理想気体の内部エネルギーは、分子の運動と温度に対応します。",
    Illustration: InternalEnergyIllustration,
  },
  "first-law-of-thermodynamics": {
    title: "熱・仕事・内部エネルギー",
    caption: "加えた熱 Q と外部からされた仕事 W によって、内部エネルギー ΔU が変化します。",
    Illustration: FirstLawIllustration,
  },
  "gas-work": {
    title: "気体の膨張と仕事",
    caption: "気体が膨張するとピストンが動き、体積変化にともなう仕事が生じます。",
    Illustration: GasWorkIllustration,
  },
  "isochoric-process": {
    title: "体積が変わらない変化",
    caption: "容器の体積が一定なら、体積変化による仕事は0です。",
    Illustration: IsochoricProcessIllustration,
  },
  "isobaric-process": {
    title: "圧力一定でピストンが動く",
    caption: "圧力が一定のまま体積が変わると、W = -pΔV の仕事が生じます。",
    Illustration: IsobaricProcessIllustration,
  },
  "isothermal-process": {
    title: "温度が変わらない変化",
    caption: "理想気体では温度が一定なら内部エネルギーも変化しません。",
    Illustration: IsothermalProcessIllustration,
  },
  "adiabatic-process": {
    title: "熱の出入りがない変化",
    caption: "断熱変化では外部と熱をやり取りしないため Q = 0 です。",
    Illustration: AdiabaticProcessIllustration,
  },
  "heat-engine-efficiency": {
    title: "熱を仕事に変える装置",
    caption: "熱機関は高温熱源から受け取った熱の一部を仕事として取り出します。",
    Illustration: HeatEngineEfficiencyIllustration,
  },
  "wave-basic": {
    title: "波長・振幅・進行方向",
    caption: "波の速さは、振動数と波長の積 v = fλ で表されます。",
    Illustration: WaveBasicIllustration,
  },
  "transverse-longitudinal-wave": {
    title: "横波と縦波の違い",
    caption: "横波は進行方向に垂直に、縦波は進行方向に平行に媒質が振動します。",
    Illustration: TransverseLongitudinalWaveIllustration,
  },
  "superposition-principle": {
    title: "波の変位は足し合わされる",
    caption: "同じ場所に複数の波が重なると、変位はそれぞれの和になります。",
    Illustration: SuperpositionIllustration,
  },
  "standing-wave": {
    title: "節と腹が動かない波",
    caption: "定常波では、振動しない節と大きく振動する腹ができます。",
    Illustration: StandingWaveIllustration,
  },
  "string-natural-vibration": {
    title: "両端固定の弦にできる波",
    caption: "弦の長さに合う波長だけが固有振動として現れます。",
    Illustration: StringNaturalVibrationIllustration,
  },
  "air-column-resonance": {
    title: "管の中にできる定常波",
    caption: "開管と閉管では端の条件が違うため、共鳴する波長も変わります。",
    Illustration: AirColumnResonanceIllustration,
  },
  "three-elements-of-sound": {
    title: "音の高さと大きさ",
    caption: "音の高さは振動数、大きさは主に振幅と関係します。",
    Illustration: SoundElementsIllustration,
  },
  "doppler-effect": {
    title: "動く音源で波面の間隔が変わる",
    caption: "音源が近づくと波面の間隔が狭くなり、観測される音は高くなります。",
    Illustration: DopplerEffectIllustration,
  },
  "reflection-refraction": {
    title: "境界面で波の進む向きが変わる",
    caption: "入射した波は反射し、媒質が変わると屈折します。",
    Illustration: ReflectionRefractionIllustration,
  },
  interference: {
    title: "2つの波源からの波が重なる",
    caption: "経路差によって波は強め合ったり弱め合ったりします。",
    Illustration: InterferenceIllustration,
  },
  "light-interference": {
    title: "明線と暗線ができる",
    caption: "光の干渉では、強め合う場所が明るく、弱め合う場所が暗く見えます。",
    Illustration: LightInterferenceIllustration,
  },
  "youngs-experiment": {
    title: "二重スリットで干渉じまを作る",
    caption: "2つのスリットから出た光がスクリーン上で干渉します。",
    Illustration: YoungsExperimentIllustration,
  },
  "thin-film-interference": {
    title: "薄膜の上下で反射した光が干渉する",
    caption: "膜の厚さによる経路差で、色や明暗が変わります。",
    Illustration: ThinFilmInterferenceIllustration,
  },
  "diffraction-grating": {
    title: "多数のすき間で光が強め合う",
    caption: "回折格子では、特定の方向に強い光が現れます。",
    Illustration: DiffractionGratingIllustration,
  },
  lens: {
    title: "レンズで光を集めて像を作る",
    caption: "凸レンズでは焦点距離、物体距離、像距離がレンズの公式で結びつきます。",
    Illustration: LensIllustration,
  },
  "coulombs-law": {
    title: "電荷どうしにはたらく力",
    caption: "2つの電荷の間には、距離の2乗に反比例する静電気力がはたらきます。",
    Illustration: CoulombsLawIllustration,
  },
  "electric-field": {
    title: "電荷のまわりにできる電場",
    caption: "電場 E は、電荷に力を及ぼす空間の性質を表します。",
    Illustration: ElectricFieldIllustration,
  },
  "electric-potential": {
    title: "電位差と電場",
    caption: "一様電場では、電位差 V は電場 E と距離 d の積で表されます。",
    Illustration: ElectricPotentialIllustration,
  },
  capacitor: {
    title: "電荷を蓄える平行板",
    caption: "コンデンサーは2枚の極板に電荷を蓄え、電場を作ります。",
    Illustration: CapacitorIllustration,
  },
  "electric-current": {
    title: "導線を流れる電荷",
    caption: "電流 I は、単位時間あたりに流れる電荷量として表されます。",
    Illustration: ElectricCurrentIllustration,
  },
  "ohms-law": {
    title: "電圧・電流・抵抗の関係",
    caption: "抵抗 R に電流 I が流れると、電圧 V = RI が生じます。",
    Illustration: OhmsLawIllustration,
  },
  "resistor-connections": {
    title: "直列と並列の違い",
    caption: "抵抗のつなぎ方によって、合成抵抗の求め方が変わります。",
    Illustration: ResistorConnectionsIllustration,
  },
  "joule-heat": {
    title: "抵抗で電気エネルギーが熱になる",
    caption: "電流が抵抗を流れると、ジュール熱が発生します。",
    Illustration: JouleHeatIllustration,
  },
  "electric-power": {
    title: "電気エネルギーを使う速さ",
    caption: "電力 P は、電流と電圧の積で表されます。",
    Illustration: ElectricPowerIllustration,
  },
  "magnetic-field": {
    title: "磁石のまわりの磁場",
    caption: "磁場 B は、磁石や電流のまわりにできる磁気的な空間です。",
    Illustration: MagneticFieldIllustration,
  },
  "force-on-current": {
    title: "磁場中の導線が受ける力",
    caption: "磁場中で電流が流れる導線には、向きに応じた力がはたらきます。",
    Illustration: ForceOnCurrentIllustration,
  },
  "lorentz-force": {
    title: "磁場中を動く電荷が受ける力",
    caption: "速度 v で動く電荷は、磁場 B からローレンツ力を受けます。",
    Illustration: LorentzForceIllustration,
  },
  "electromagnetic-induction": {
    title: "磁束の変化が起電力を生む",
    caption: "コイルを貫く磁束が変化すると、誘導起電力が発生します。",
    Illustration: ElectromagneticInductionIllustration,
  },
  "lenzs-law": {
    title: "変化を妨げる向きに電流が流れる",
    caption: "誘導電流は、磁束の変化を打ち消す向きに流れます。",
    Illustration: LenzsLawIllustration,
  },
  "alternating-current": {
    title: "時間とともに変化する電圧・電流",
    caption: "交流では、電圧や電流が正弦波のように周期的に変化します。",
    Illustration: AlternatingCurrentIllustration,
  },
  reactance: {
    title: "交流でのコイルとコンデンサー",
    caption: "コイルとコンデンサーは、交流に対して周波数に応じた抵抗のようにふるまいます。",
    Illustration: ReactanceIllustration,
  },
  "rlc-circuit": {
    title: "R・L・Cを含む交流回路",
    caption: "RLC回路では、抵抗とリアクタンスを合わせてインピーダンスで考えます。",
    Illustration: RlcCircuitIllustration,
  },
  "photoelectric-effect": {
    title: "光で電子が飛び出す現象",
    caption: "金属に十分高い振動数の光を当てると、光電子が飛び出します。",
    Illustration: PhotoelectricEffectIllustration,
  },
  photon: {
    title: "光を粒として見る",
    caption: "光子1個のエネルギーは、振動数 f に比例します。",
    Illustration: PhotonIllustration,
  },
  "matter-wave": {
    title: "粒子にも波の性質がある",
    caption: "運動量 p をもつ粒子には、ド・ブロイ波長 λ = h/p が対応します。",
    Illustration: MatterWaveIllustration,
  },
  "bohr-model": {
    title: "電子が許された軌道を回る",
    caption: "ボーア模型では、電子の軌道は量子条件を満たすものだけが許されます。",
    Illustration: BohrModelIllustration,
  },
  "hydrogen-energy-level": {
    title: "とびとびのエネルギー準位",
    caption: "水素原子の電子は連続ではなく、決まったエネルギー準位をとります。",
    Illustration: HydrogenEnergyLevelIllustration,
  },
  "atomic-nucleus": {
    title: "陽子と中性子でできた原子核",
    caption: "原子核は陽子と中性子からなり、質量数はその合計で表します。",
    Illustration: AtomicNucleusIllustration,
  },
  "radioactive-decay": {
    title: "不安定な原子核が崩壊する",
    caption: "放射性原子核は時間とともに崩壊し、数が減っていきます。",
    Illustration: RadioactiveDecayIllustration,
  },
  "half-life": {
    title: "数が半分になる時間",
    caption: "半減期 T ごとに、残っている原子核の数は半分になります。",
    Illustration: HalfLifeIllustration,
  },
  "nuclear-reaction": {
    title: "原子核の反応でエネルギーが出入りする",
    caption: "核反応では、反応前後の質量差がエネルギーとして現れます。",
    Illustration: NuclearReactionIllustration,
  },
  "mass-defect-binding-energy": {
    title: "質量欠損が結合エネルギーになる",
    caption: "失われた質量 Δm は、E = Δmc² のエネルギーに対応します。",
    Illustration: MassDefectBindingEnergyIllustration,
  },
};

export default function ChapterIllustration({ chapterId }: { chapterId: string }) {
  const entry = illustrations[chapterId];

  if (!entry) {
    return null;
  }

  const { Illustration } = entry;

  return (
    <section aria-labelledby="chapter-visual-title" className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <p className="text-[10px] font-black tracking-[0.18em] text-brand-blue">VISUAL GUIDE</p>
        <h2 id="chapter-visual-title" className="mt-1 text-xl font-black text-brand-navy">現象をイメージする</h2>
        <p className="mt-1 text-sm font-medium text-slate-500">{entry.title}</p>
      </div>
      <div className="overflow-hidden rounded-md border border-brand-soft bg-blue-50/40 px-3 py-4">
        <Illustration />
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{entry.caption}</p>
    </section>
  );
}
