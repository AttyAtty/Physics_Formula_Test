export type UnitId =
  | "mechanics"
  | "thermodynamics"
  | "waves"
  | "electromagnetism"
  | "atomic"
  | "all";

export type QuizMode = "name-to-formula" | "formula-to-name" | "fill-blank";

export type QuizCount = "all" | "5" | "10" | "15";

export type Unit = {
  id: UnitId;
  name: string;
};

export type Chapter = {
  id: string;
  unitId: UnitId;
  name: string;
  description: string;
};

export type FormulaItem = {
  id: string;
  unit: UnitId;
  unitName: string;
  chapter: string;
  chapterName: string;
  name: string;
  formula: string;
  blankFormula: string;
  description: string;
};

export type Formula = FormulaItem;
