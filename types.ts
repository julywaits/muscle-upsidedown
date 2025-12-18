
export type MuscleGroup = 'LEGS' | 'BACK' | 'CHEST';

export interface UserData {
  startDate: string;
  accumulated: {
    LEGS: number;
    BACK: number;
    CHEST: number;
  };
  history: TrainingLog[];
  settings: {
    weight: number;
    age: number;
  };
}

export interface TrainingLog {
  date: string;
  groups: MuscleGroup[];
}

export enum TrainingStage {
  NEWBIE = 'PHASE_01: NEWBIE',
  ADVANCED = 'PHASE_02: PRO'
}

export const TARGET_WEIGHT = 400; // 调整目标，使碎片展示更紧凑
export const TOTAL_FRAGMENTS = 160; // 底部矩阵碎片总数

export const DAILY_GAINS = {
  [TrainingStage.NEWBIE]: {
    LEGS: 2.5,
    BACK: 2.0,
    CHEST: 2.1
  },
  [TrainingStage.ADVANCED]: {
    LEGS: 1.25,
    BACK: 1.0,
    CHEST: 1.05
  }
};
