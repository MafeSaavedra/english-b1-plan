import { emptyProgress, STORAGE_KEY, type ProgressRepository } from './repository'
import { migrateProgress } from './migrateProgress'
import type { ProgressState } from '../types'

function mergeProgress(raw: Partial<ProgressState> | null): ProgressState {
  const base = emptyProgress()
  if (!raw) return base
  return migrateProgress({
    ...base,
    ...raw,
    settings: { ...base.settings, ...raw.settings },
    completedBlocks: raw.completedBlocks ?? {},
    completedDays: raw.completedDays ?? [],
    knownWordIds: raw.knownWordIds ?? [],
    learnedWordIds: raw.learnedWordIds ?? [],
    personalWords: raw.personalWords ?? [],
    knownChunkIds: raw.knownChunkIds ?? [],
    learnedChunkIds: raw.learnedChunkIds ?? [],
    personalChunks: raw.personalChunks ?? [],
    quizResults: raw.quizResults ?? [],
    mockScores: raw.mockScores ?? [],
    writingDrafts: raw.writingDrafts ?? {},
    exerciseAnswers: raw.exerciseAnswers ?? {},
  })
}

export const localRepository: ProgressRepository = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return mergeProgress(raw ? (JSON.parse(raw) as Partial<ProgressState>) : null)
    } catch {
      return emptyProgress()
    }
  },
  save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  },
}

export const progressRepository: ProgressRepository = localRepository
