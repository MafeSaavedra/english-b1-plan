import { dayIndex, dayKey, LEGACY_PLAN_START } from '../lib/dates'
import type { ProgressState } from '../types'

const ISO = /^\d{4}-\d{2}-\d{2}$/

function stableBlockId(blockId: string): string {
  return blockId.replace(/^\d{4}-\d{2}-\d{2}-/, '')
}

function toDayKey(value: string, planStart: string): string | null {
  if (/^\d+$/.test(value)) return value
  if (!ISO.test(value)) return null
  const index = dayIndex(planStart, value)
  if (index < 0) return null
  return dayKey(index)
}

function remapRecord<T>(record: Record<string, T>, planStart: string, mapValue?: (value: T) => T): Record<string, T> {
  const next: Record<string, T> = {}
  for (const [key, value] of Object.entries(record)) {
    const [head, ...rest] = key.split(':')
    const mapped = toDayKey(head, planStart)
    if (mapped == null) continue
    const nextKey = rest.length ? `${mapped}:${stableBlockId(rest.join(':'))}` : mapped
    next[nextKey] = mapValue ? mapValue(value) : value
  }
  return next
}

export function migrateProgress(state: ProgressState): ProgressState {
  const legacyDates = state.completedDays.some((day) => ISO.test(day))
    || Object.keys(state.completedBlocks).some((key) => ISO.test(key))
    || state.quizResults.some((item) => ISO.test(item.day))
    || state.mockScores.some((item) => ISO.test(item.date) && item.dayIndex == null)

  if (!legacyDates) return state

  const planStart = LEGACY_PLAN_START
  const completedDays = state.completedDays
    .map((day) => toDayKey(day, planStart))
    .filter((day): day is string => day != null)

  const completedBlocks: Record<string, string[]> = {}
  for (const [key, blocks] of Object.entries(state.completedBlocks)) {
    const mapped = toDayKey(key, planStart)
    if (mapped == null) continue
    completedBlocks[mapped] = blocks.map(stableBlockId)
  }

  return {
    ...state,
    completedDays: Array.from(new Set(completedDays)),
    completedBlocks,
    quizResults: state.quizResults.flatMap((item) => {
      const mapped = item.dayIndex != null ? String(item.dayIndex) : toDayKey(item.day, planStart)
      if (mapped == null) return []
      return [{ ...item, day: mapped, dayIndex: Number(mapped), blockId: stableBlockId(item.blockId) }]
    }),
    mockScores: state.mockScores.flatMap((item) => {
      const mapped = item.dayIndex != null ? item.dayIndex : dayIndex(planStart, item.date)
      if (mapped < 0) return []
      return [{ ...item, dayIndex: mapped, id: `${mapped}-${item.paper}` }]
    }),
    writingDrafts: remapRecord(state.writingDrafts, planStart),
    exerciseAnswers: remapRecord(state.exerciseAnswers, planStart),
  }
}
