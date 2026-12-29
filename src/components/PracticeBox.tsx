import { useState } from 'react'
import { useProgress } from '../store/progress'

export function PracticeBox({ storageKey, label }: { storageKey: string; label: string }) {
  const saved = useProgress((state) => state.writingDrafts[storageKey])
  const saveWriting = useProgress((state) => state.saveWriting)
  const [text, setText] = useState(saved?.text ?? '')

  return (
    <label className="practice-box">
      {label}
      <textarea
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          saveWriting(storageKey, {
            text: event.target.value,
            checks: saved?.checks ?? [],
            updatedAt: new Date().toISOString(),
          })
        }}
      />
    </label>
  )
}
