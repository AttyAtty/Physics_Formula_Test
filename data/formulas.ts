import type { Chapter, Formula, Unit } from "@/types/formula";

export const units: Unit[] = [
  { id: "mechanics", name: "力学" },
  { id: "thermodynamics", name: "熱力学" },
  { id: "waves", name: "波" },
  { id: "electromagnetism", name: "電磁気" },
  { id: "atoms", name: "原子" },
  { id: "all", name: "全範囲" },
];

export const chapters: Chapter[] = [
  {
    id: "uniform-acceleration",
    unitId: "mechanics",
    name: "等加速度運動",
    description: "速度、変位、加速度の関係を扱う基本公式です。",
  },
  {
    id: "mechanical-energy",
    unitId: "mechanics",
    name: "力学的エネルギー保存",
    description: "運動エネルギーと位置エネルギーの和が保存される関係です。",
  },
  {
    id: "momentum",
    unitId: "mechanics",
    name: "運動量",
    description: "運動量、力積、反発係数を扱う公式です。",
  },
];

export const formulas: Formula[] = [
  {
    id: "velocity-time",
    chapterId: "uniform-acceleration",
    name: "速度の式",
    expression: "v = v0 + at",
    description: "初速度 v0、加速度 a、時間 t から時刻 t の速度 v を求める。",
    blankExpression: "v = v0 + ___",
    answer: "at",
  },
  {
    id: "displacement-time",
    chapterId: "uniform-acceleration",
    name: "変位の式",
    expression: "x = v0t + 1/2 at^2",
    description: "初速度 v0、加速度 a、時間 t から変位 x を求める。",
    blankExpression: "x = ___ + 1/2 at^2",
    answer: "v0t",
  },
  {
    id: "velocity-displacement",
    chapterId: "uniform-acceleration",
    name: "時間を含まない速度の式",
    expression: "v^2 - v0^2 = 2ax",
    description: "時間 t を使わず、速度と変位と加速度の関係を表す。",
    blankExpression: "v^2 - v0^2 = ___",
    answer: "2ax",
  },
  {
    id: "kinetic-energy",
    chapterId: "mechanical-energy",
    name: "運動エネルギー",
    expression: "K = 1/2 mv^2",
    description: "質量 m、速さ v の物体がもつ運動エネルギー K を表す。",
    blankExpression: "K = 1/2 m___",
    answer: "v^2",
  },
  {
    id: "gravitational-potential-energy",
    chapterId: "mechanical-energy",
    name: "重力による位置エネルギー",
    expression: "U = mgh",
    description: "質量 m の物体が高さ h にあるときの位置エネルギー U を表す。",
    blankExpression: "U = ___",
    answer: "mgh",
  },
  {
    id: "mechanical-energy-conservation",
    chapterId: "mechanical-energy",
    name: "力学的エネルギー保存則",
    expression: "1/2 mv1^2 + mgh1 = 1/2 mv2^2 + mgh2",
    description: "保存力だけが仕事をするとき、力学的エネルギーの和は一定になる。",
    blankExpression: "1/2 mv1^2 + mgh1 = ___ + mgh2",
    answer: "1/2 mv2^2",
  },
  {
    id: "momentum-definition",
    chapterId: "momentum",
    name: "運動量",
    expression: "p = mv",
    description: "質量 m、速度 v の物体の運動量 p を表す。",
    blankExpression: "p = ___",
    answer: "mv",
  },
  {
    id: "impulse-momentum",
    chapterId: "momentum",
    name: "力積と運動量の変化",
    expression: "Ft = mv' - mv",
    description: "力積 Ft は運動量の変化に等しい。",
    blankExpression: "Ft = ___ - mv",
    answer: "mv'",
  },
  {
    id: "momentum-conservation",
    chapterId: "momentum",
    name: "運動量保存則",
    expression: "m1v1 + m2v2 = m1v1' + m2v2'",
    description: "外力の和が 0 のとき、衝突前後で運動量の和は保存される。",
    blankExpression: "m1v1 + m2v2 = ___ + m2v2'",
    answer: "m1v1'",
  },
];

export function getUnitById(unitId: string) {
  return units.find((unit) => unit.id === unitId);
}

export function getChaptersByUnit(unitId: string) {
  if (unitId === "all") {
    return chapters;
  }

  return chapters.filter((chapter) => chapter.unitId === unitId);
}

export function getChapterIdsByUnit(unitId: string) {
  return getChaptersByUnit(unitId).map((chapter) => chapter.id);
}

export function getChapterById(chapterId: string) {
  return chapters.find((chapter) => chapter.id === chapterId);
}

export function getFormulasByChapter(chapterId: string) {
  return formulas.filter((formula) => formula.chapterId === chapterId);
}

export function getFormulasByChapters(chapterIds: string[]) {
  const selected = new Set(chapterIds);
  return formulas.filter((formula) => selected.has(formula.chapterId));
}
