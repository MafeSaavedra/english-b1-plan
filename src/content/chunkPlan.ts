import { CHUNKS, type LexicalChunk } from './chunks'
import { weekPlan } from './syllabus'

const FOCUS_TOPICS: Record<string, string[]> = {
  introductions: ['speaking', 'email'],
  present: ['time', 'collocations'],
  past: ['story', 'time'],
  perfect: ['story', 'time'],
  future: ['time', 'suggestions'],
  compare: ['opinions', 'preferences'],
  modals: ['suggestions'],
  quantity: ['collocations'],
  conditional1: ['suggestions', 'opinions'],
  conditional2: ['preferences', 'opinions'],
  passive: ['linking'],
  relatives: ['linking'],
  reported: ['email', 'speaking'],
  'verb-patterns': ['collocations'],
  phrasal: ['collocations'],
  linking: ['linking', 'email'],
  'reading-exam': ['speaking', 'linking'],
  'listening-exam': ['speaking', 'time'],
  'speaking-exam': ['speaking', 'opinions', 'agreement'],
  'writing-exam': ['email', 'story', 'linking'],
  mocks: ['speaking', 'linking'],
  review: ['speaking', 'email', 'story'],
  final: ['speaking', 'email'],
}

export function weeklyChunks(week: number, knownIds: string[], count = 5): LexicalChunk[] {
  const known = new Set(knownIds)
  const unknown = CHUNKS.filter((chunk) => !known.has(chunk.id))
  if (unknown.length === 0) return []
  const preferred = new Set(FOCUS_TOPICS[weekPlan(week).focus] ?? [])
  const related = unknown.filter((chunk) => preferred.has(chunk.topics))
  const rest = unknown.filter((chunk) => !preferred.has(chunk.topics))
  const startRelated = related.length ? ((week - 1) * count) % related.length : 0
  const rotatedRelated = related.length ? [...related.slice(startRelated), ...related.slice(0, startRelated)] : []
  const startRest = rest.length ? ((week - 1) * count) % rest.length : 0
  const rotatedRest = rest.length ? [...rest.slice(startRest), ...rest.slice(0, startRest)] : []
  return [...rotatedRelated, ...rotatedRest].slice(0, Math.min(count, unknown.length))
}

export function seenChunks(week: number, knownIds: string[]): LexicalChunk[] {
  const seen = new Map<string, LexicalChunk>()
  for (let current = 1; current <= week; current += 1) {
    for (const chunk of weeklyChunks(current, knownIds)) seen.set(chunk.id, chunk)
  }
  return [...seen.values()]
}
