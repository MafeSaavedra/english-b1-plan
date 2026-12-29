import { useMemo, useState } from 'react'
import type { Exercise } from '../types'
import { gradeExercises, isCorrect } from '../lib/grade'
import { useProgress } from '../store/progress'

export function ExerciseList({
  storageKey,
  day,
  blockId,
  exercises,
}: {
  storageKey: string
  day: string
  blockId: string
  exercises: Exercise[]
}) {
  const saved = useProgress((state) => state.exerciseAnswers[storageKey])
  const saveAnswers = useProgress((state) => state.saveAnswers)
  const saveQuiz = useProgress((state) => state.saveQuiz)
  const [answers, setAnswers] = useState<Record<string, string>>(saved ?? {})
  const [checked, setChecked] = useState(false)
  const result = useMemo(() => gradeExercises(exercises, answers), [answers, exercises])

  function update(id: string, value: string) {
    const next = { ...answers, [id]: value }
    setAnswers(next)
    saveAnswers(storageKey, next)
  }

  return (
    <div className="stack">
      {exercises.map((exercise, index) => (
        <div key={exercise.id} className="stack">
          <strong>
            {index + 1}. {exercise.prompt}
          </strong>
          {exercise.type === 'gap' ? (
            <input
              type="text"
              value={answers[exercise.id] ?? ''}
              onChange={(event) => update(exercise.id, event.target.value)}
            />
          ) : (
            <div className="stack">
              {(exercise.options ?? []).map((option) => (
                <label key={option} className="option">
                  <input
                    type="radio"
                    name={exercise.id}
                    checked={answers[exercise.id] === option}
                    onChange={() => update(exercise.id, option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
          {checked && (
            <p className={isCorrect(exercise, answers[exercise.id] ?? '') ? 'feedback-ok' : 'feedback-bad'}>
              {isCorrect(exercise, answers[exercise.id] ?? '') ? 'Correcto. ' : `Respuesta: ${exercise.answer.replace('|', ' / ')}. `}
              {exercise.explanation} {exercise.explanationEs}
            </p>
          )}
        </div>
      ))}
      <div className="row">
        <button
          className="btn"
          type="button"
          onClick={() => {
            setChecked(true)
            saveQuiz({
              day,
              blockId,
              score: result.score,
              total: result.total,
              at: new Date().toISOString(),
            })
          }}
        >
          Corregir
        </button>
        {checked && (
          <span>
            {result.score} / {result.total}
          </span>
        )}
      </div>
    </div>
  )
}
