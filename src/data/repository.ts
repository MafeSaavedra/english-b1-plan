import type { ProgressState } from '../types'
import { DEFAULT_EXAM_DATE, DEFAULT_PLAN_START } from '../lib/dates'

export const STORAGE_KEY = 'mafe-b1-plan-v1'

export function emptyProgress(): ProgressState {
  return {
    settings: {
      planStart: DEFAULT_PLAN_START,
      examDate: DEFAULT_EXAM_DATE,
      theme: 'light',
      studentName: 'Mafe',
    },
    completedBlocks: {},
    completedDays: [],
    knownWordIds: [],
    learnedWordIds: [],
    personalWords: [],
    knownChunkIds: [],
    learnedChunkIds: [],
    personalChunks: [],
    quizResults: [],
    mockScores: [],
    writingDrafts: {},
    exerciseAnswers: {},
  }
}

export interface ProgressRepository {
  load(): ProgressState
  save(state: ProgressState): void
}
