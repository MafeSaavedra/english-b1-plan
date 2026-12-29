import type { Exercise } from '../types'

export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ')
}

export function isCorrect(exercise: Exercise, given: string): boolean {
  const expected = exercise.answer.split('|').map(normalizeAnswer)
  return expected.includes(normalizeAnswer(given))
}

export function gradeExercises(
  exercises: Exercise[],
  answers: Record<string, string>,
): { score: number; total: number } {
  const score = exercises.filter((exercise) => isCorrect(exercise, answers[exercise.id] ?? '')).length
  return { score, total: exercises.length }
}

export function countWords(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}
