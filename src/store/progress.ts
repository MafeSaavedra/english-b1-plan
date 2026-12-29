import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { emptyProgress, STORAGE_KEY } from '../data/repository'
import { progressRepository } from '../data/localRepository'
import { migrateProgress } from '../data/migrateProgress'
import type {
  AppSettings,
  MockScore,
  PersonalChunk,
  PersonalWord,
  ProgressState,
  QuizResult,
  WritingDraft,
} from '../types'

interface ProgressStore extends ProgressState {
  setSettings: (patch: Partial<AppSettings>) => void
  toggleBlock: (day: string, blockId: string) => void
  markDayDone: (day: string, done: boolean) => void
  markKnown: (wordId: string) => void
  markLearned: (wordId: string) => void
  addPersonalWord: (word: Omit<PersonalWord, 'id' | 'createdAt'>) => void
  removePersonalWord: (id: string) => void
  markChunkKnown: (chunkId: string) => void
  markChunkLearned: (chunkId: string) => void
  addPersonalChunk: (chunk: Omit<PersonalChunk, 'id' | 'createdAt'>) => void
  removePersonalChunk: (id: string) => void
  saveQuiz: (result: QuizResult) => void
  saveMock: (score: MockScore) => void
  saveWriting: (key: string, draft: WritingDraft) => void
  saveAnswers: (key: string, answers: Record<string, string>) => void
  resetAll: () => void
}

export const useProgress = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...emptyProgress(),
      setSettings: (patch) => {
        const settings = { ...get().settings, ...patch }
        set({ settings })
        progressRepository.save({ ...get(), settings })
      },
      toggleBlock: (day, blockId) => {
        const current = get().completedBlocks[day] ?? []
        const next = current.includes(blockId)
          ? current.filter((id) => id !== blockId)
          : [...current, blockId]
        set({ completedBlocks: { ...get().completedBlocks, [day]: next } })
      },
      markDayDone: (day, done) => {
        const completedDays = done
          ? Array.from(new Set([...get().completedDays, day]))
          : get().completedDays.filter((item) => item !== day)
        set({ completedDays })
      },
      markKnown: (wordId) => {
        set({ knownWordIds: Array.from(new Set([...get().knownWordIds, wordId])) })
      },
      markLearned: (wordId) => {
        set({ learnedWordIds: Array.from(new Set([...get().learnedWordIds, wordId])) })
      },
      addPersonalWord: (word) => {
        const entry: PersonalWord = {
          ...word,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        }
        set({ personalWords: [entry, ...get().personalWords] })
      },
      removePersonalWord: (id) => {
        set({ personalWords: get().personalWords.filter((word) => word.id !== id) })
      },
      markChunkKnown: (chunkId) => {
        set({ knownChunkIds: Array.from(new Set([...get().knownChunkIds, chunkId])) })
      },
      markChunkLearned: (chunkId) => {
        set({ learnedChunkIds: Array.from(new Set([...get().learnedChunkIds, chunkId])) })
      },
      addPersonalChunk: (chunk) => {
        const entry: PersonalChunk = {
          ...chunk,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        }
        set({ personalChunks: [entry, ...get().personalChunks] })
      },
      removePersonalChunk: (id) => {
        set({ personalChunks: get().personalChunks.filter((chunk) => chunk.id !== id) })
      },
      saveQuiz: (result) => {
        const quizResults = [
          result,
          ...get().quizResults.filter(
            (item) => !(item.day === result.day && item.blockId === result.blockId),
          ),
        ]
        set({ quizResults })
      },
      saveMock: (score) => {
        set({ mockScores: [score, ...get().mockScores.filter((item) => item.id !== score.id)] })
      },
      saveWriting: (key, draft) => {
        set({ writingDrafts: { ...get().writingDrafts, [key]: draft } })
      },
      saveAnswers: (key, answers) => {
        set({ exerciseAnswers: { ...get().exerciseAnswers, [key]: answers } })
      },
      resetAll: () => set({ ...emptyProgress(), settings: get().settings }),
    }),
    {
      name: STORAGE_KEY,
      merge: (persisted, current) => {
        const incoming = (persisted ?? {}) as Partial<ProgressState>
        const merged = {
          ...current,
          ...incoming,
          settings: { ...current.settings, ...incoming.settings },
        }
        return { ...merged, ...migrateProgress(merged) }
      },
      partialize: (state) => ({
        settings: state.settings,
        completedBlocks: state.completedBlocks,
        completedDays: state.completedDays,
        knownWordIds: state.knownWordIds,
        learnedWordIds: state.learnedWordIds,
        personalWords: state.personalWords,
        knownChunkIds: state.knownChunkIds,
        learnedChunkIds: state.learnedChunkIds,
        personalChunks: state.personalChunks,
        quizResults: state.quizResults,
        mockScores: state.mockScores,
        writingDrafts: state.writingDrafts,
        exerciseAnswers: state.exerciseAnswers,
      }),
    },
  ),
)
