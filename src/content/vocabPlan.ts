import { VOCABULARY } from './vocabulary'
import type { VocabWord } from '../types'

export function weeklyWords(week: number, knownIds: string[], count = 15): VocabWord[] {
  const known = new Set(knownIds)
  const unknown = VOCABULARY.filter((word) => !known.has(word.id))
  if (unknown.length === 0) return []
  const start = ((week - 1) * count) % unknown.length
  const rotated = [...unknown.slice(start), ...unknown.slice(0, start)]
  return rotated.slice(0, Math.min(count, rotated.length))
}

export function youtubeSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}
