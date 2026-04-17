export type IlmBranch =
  | 'aqeedah'
  | 'quran_sunnah'
  | 'seerah'
  | 'golden_age'
  | 'fiqh_akhlaq';

export type ResourceKey = 'scrolls' | 'dinars' | 'bricks' | 'dates';

export type BuildingKind = 'tent' | 'well' | 'madrasa' | 'library' | 'mosque';

export interface Resources {
  scrolls: number;
  dinars: number;
  bricks: number;
  dates: number;
}

export interface BuildingDef {
  kind: BuildingKind;
  label: string;
  description: string;
  color: number;
  branch: IlmBranch;
  baseCost: Partial<Resources>;
  baseProduction: Partial<Resources>;
  upgradeScale: number;
}

export interface BuildingInstance {
  id: string;
  kind: BuildingKind;
  tileX: number;
  tileY: number;
  level: number;
}

export interface Question {
  id: string;
  branch: IlmBranch;
  difficulty: 1 | 2 | 3;
  prompt: string;
  choices: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
  sources?: string[];
  tags?: string[];
}

export interface GameState {
  version: 1;
  day: number;
  tickCount: number;
  resources: Resources;
  buildings: BuildingInstance[];
  answeredQuestionIds: string[];
}

export interface Tile {
  x: number;
  y: number;
}

export const ILM_BRANCH_LABELS: Record<IlmBranch, string> = {
  aqeedah: 'Aqeedah',
  quran_sunnah: 'Quran & Sunnah',
  seerah: 'Seerah',
  golden_age: 'Golden Age Science',
  fiqh_akhlaq: 'Fiqh & Akhlaq',
};

export const RESOURCE_LABELS: Record<ResourceKey, string> = {
  scrolls: 'Scrolls',
  dinars: 'Dinars',
  bricks: 'Bricks',
  dates: 'Dates',
};

export const RESOURCE_SYMBOLS: Record<ResourceKey, string> = {
  scrolls: 'Scrolls',
  dinars: 'Dinars',
  bricks: 'Bricks',
  dates: 'Dates',
};
