import { CHUNKS, type ChunkFunction, type ChunkLevel, type LexicalChunk } from './chunks'
import { weekPlan } from './syllabus'

const PREFERRED: Record<string, ChunkFunction[]> = {
  introductions: ['informal-conversation', 'natural-responses', 'asking-clarification'],
  present: ['routines', 'feelings-needs'],
  past: ['experiences', 'explaining-situations'],
  perfect: ['experiences'],
  future: ['plans'],
  compare: ['opinions', 'agree-disagree'],
  modals: ['plans', 'everyday-problems'],
  quantity: ['explaining-situations', 'everyday-problems'],
  conditional1: ['plans', 'opinions'],
  conditional2: ['opinions', 'feelings-needs'],
  passive: ['explaining-situations'],
  relatives: ['explaining-situations'],
  reported: ['explaining-situations', 'asking-clarification'],
  'verb-patterns': ['feelings-needs', 'plans'],
  phrasal: ['routines', 'everyday-problems'],
  linking: ['opinions', 'explaining-situations'],
  'reading-exam': ['asking-clarification', 'explaining-situations'],
  'listening-exam': ['asking-clarification', 'natural-responses'],
  'speaking-exam': ['opinions', 'agree-disagree', 'asking-clarification'],
  'writing-exam': ['exam-writing', 'plans'],
  mocks: ['natural-responses', 'asking-clarification'],
  review: ['informal-conversation', 'opinions', 'experiences'],
  final: ['natural-responses', 'plans'],
}

function seedRandom(seed: number): () => number {
  let value = seed >>> 0
  return () => {
    value += 0x6d2b79f5
    let next = Math.imul(value ^ (value >>> 15), 1 | value)
    next ^= next + Math.imul(next ^ (next >>> 7), 61 | next)
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    ;[copy[index], copy[swap]] = [copy[swap], copy[index]]
  }
  return copy
}

function allowedLevels(week: number): ChunkLevel[] {
  if (week <= 7) return ['A2', 'A2-B1']
  if (week <= 15) return ['A2-B1', 'B1', 'A2']
  return ['B1', 'A2-B1']
}

function preferredLevels(week: number): ChunkLevel[] {
  if (week <= 7) return ['A2', 'A2-B1']
  if (week <= 15) return ['A2-B1', 'B1']
  return ['B1', 'A2-B1']
}

function isFormal(chunk: LexicalChunk): boolean {
  return chunk.register === 'formal' || chunk.function === 'exam-writing' || chunk.context === 'email'
}

function withExample(chunk: LexicalChunk, index: number): LexicalChunk {
  const example = chunk.examples[index % chunk.examples.length] ?? chunk.examples[0]
  return { ...chunk, example: example.en, exampleEs: example.es }
}

function pickNew(
  pool: LexicalChunk[],
  chosen: LexicalChunk[],
  random: () => number,
  preferred: Set<ChunkFunction>,
  levels: ChunkLevel[],
): LexicalChunk | undefined {
  const usedFunctions = new Set(chosen.map((chunk) => chunk.function))
  const formalCount = chosen.filter(isFormal).length
  const ranked = shuffle(pool, random)
    .filter((chunk) => !usedFunctions.has(chunk.function))
    .filter((chunk) => formalCount === 0 || !isFormal(chunk))
  const contexts = new Set(chosen.map((chunk) => chunk.context))
  for (const level of levels) {
    const atLevel = ranked.filter((chunk) => chunk.level === level)
    const preferredHit = atLevel.find((chunk) => preferred.has(chunk.function))
    const freshContext = atLevel.find((chunk) => !contexts.has(chunk.context))
    const chosenChunk = preferredHit ?? freshContext ?? atLevel[0]
    if (chosenChunk) return chosenChunk
  }
  return undefined
}

export function weeklyChunks(week: number, excludedIds: string[], count = 5): LexicalChunk[] {
  const excluded = new Set(excludedIds)
  const shownBefore = new Set<string>()
  const recent = new Set<string>()
  for (let current = 1; current < week; current += 1) {
    const previous = selectWeek(current, excluded, shownBefore, recent, count)
    for (const chunk of previous) {
      shownBefore.add(chunk.id)
      recent.add(chunk.id)
    }
    const old = [...recent]
    if (old.length > count * 3) {
      for (const id of old.slice(0, old.length - count * 3)) recent.delete(id)
    }
  }
  return selectWeek(week, excluded, shownBefore, recent, count)
}

function selectWeek(
  week: number,
  excluded: Set<string>,
  shownBefore: Set<string>,
  recent: Set<string>,
  count: number,
): LexicalChunk[] {
  const random = seedRandom(week * 9973 + 17)
  const preferred = new Set(PREFERRED[weekPlan(week).focus] ?? [])
  const levels = preferredLevels(week)
  const fallbackLevels = allowedLevels(week)
  const available = CHUNKS.filter((chunk) => !excluded.has(chunk.id) && !recent.has(chunk.id))
  const chosen: LexicalChunk[] = []

  if (week > 1) {
    const reinforcePool = shuffle(
      available.filter((chunk) => shownBefore.has(chunk.id) && levels.includes(chunk.level)),
      random,
    )
    const reinforceFallback = reinforcePool.length
      ? reinforcePool
      : shuffle(
          available.filter((chunk) => shownBefore.has(chunk.id) && fallbackLevels.includes(chunk.level)),
          random,
        )
    const reinforce = reinforceFallback.find((chunk) => !isFormal(chunk)) ?? reinforceFallback[0]
    if (reinforce) chosen.push(withExample(reinforce, 1 + (week % 2)))
  }

  const fresh = available.filter((chunk) => !shownBefore.has(chunk.id) && !chosen.some((item) => item.id === chunk.id))
  while (chosen.length < count) {
    const next =
      pickNew(fresh, chosen, random, preferred, levels) ??
      pickNew(fresh, chosen, random, preferred, fallbackLevels) ??
      pickNew(available, chosen, random, preferred, fallbackLevels)
    if (!next) break
    chosen.push(withExample(next, 0))
    const index = fresh.findIndex((chunk) => chunk.id === next.id)
    if (index >= 0) fresh.splice(index, 1)
  }

  if (new Set(chosen.map((chunk) => chunk.context)).size < 3) {
    const contexts = new Set(chosen.map((chunk) => chunk.context))
    const replacement = available.find(
      (chunk) =>
        !chosen.some((item) => item.id === chunk.id) &&
        !contexts.has(chunk.context) &&
        !chosen.some((item) => item.function === chunk.function) &&
        fallbackLevels.includes(chunk.level) &&
        (chosen.filter(isFormal).length === 0 || !isFormal(chunk)),
    )
    if (replacement && chosen.length) chosen[chosen.length - 1] = withExample(replacement, 0)
  }

  return chosen.slice(0, count)
}

export function seenChunks(week: number, excludedIds: string[]): LexicalChunk[] {
  const seen = new Map<string, LexicalChunk>()
  for (let current = 1; current <= week; current += 1) {
    for (const chunk of weeklyChunks(current, excludedIds)) seen.set(chunk.id, chunk)
  }
  return [...seen.values()]
}
