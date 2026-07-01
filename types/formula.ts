export type UnitId =
  | "mechanics"
  | "thermodynamics"
  | "waves"
  | "electromagnetism"
  | "atoms"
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

export type Formula = {
  id: string;
  chapterId: string;
  name: string;
  expression: string;
  description: string;
  blankExpression: string;
  answer: string;
};
