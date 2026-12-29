import { useState } from 'react'
import type { WritingTask } from '../types'
import { countWords } from '../lib/grade'
import { useProgress } from '../store/progress'
import { RESOURCES } from '../content/resources'

export function WritingPanel({ storageKey, task }: { storageKey: string; task: WritingTask }) {
  const saved = useProgress((state) => state.writingDrafts[storageKey])
  const saveWriting = useProgress((state) => state.saveWriting)
  const [text, setText] = useState(saved?.text ?? '')
  const [checks, setChecks] = useState<string[]>(saved?.checks ?? [])
  const words = countWords(text)

  function persist(nextText: string, nextChecks: string[]) {
    saveWriting(storageKey, { text: nextText, checks: nextChecks, updatedAt: new Date().toISOString() })
  }

  return (
    <div className="stack">
      <p>{task.prompt}</p>
      <ul>
        {task.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <textarea
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          persist(event.target.value, checks)
        }}
      />
      <p className="muted">
        Palabras: {words} · Mínimo {task.minWords} · Meta {task.targetWords}
      </p>
      <div className="stack">
        {task.checklist.map((item) => (
          <label key={item} className="option">
            <input
              type="checkbox"
              checked={checks.includes(item)}
              onChange={() => {
                const next = checks.includes(item) ? checks.filter((value) => value !== item) : [...checks, item]
                setChecks(next)
                persist(text, next)
              }}
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
      <a href={RESOURCES.writeImprove.url} target="_blank" rel="noreferrer">
        Abrir Write & Improve para feedback
      </a>
    </div>
  )
}
