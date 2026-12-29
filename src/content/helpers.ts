import type { Exercise } from '../types'

export function mcq(
  id: string,
  prompt: string,
  options: string[],
  answer: string,
  explanation: string,
  explanationEs: string,
): Exercise {
  return { id, type: 'mcq', prompt, options, answer, explanation, explanationEs }
}

export function gap(
  id: string,
  prompt: string,
  answer: string,
  explanation: string,
  explanationEs: string,
): Exercise {
  return { id, type: 'gap', prompt, answer, explanation, explanationEs }
}

export function tf(
  id: string,
  prompt: string,
  answer: 'True' | 'False',
  explanation: string,
  explanationEs: string,
): Exercise {
  return {
    id,
    type: 'truefalse',
    prompt,
    options: ['True', 'False'],
    answer,
    explanation,
    explanationEs,
  }
}
