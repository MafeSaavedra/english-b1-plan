import { Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ListeningTask } from '../types'
import { speakDialogue, speakListeningLine, stopSpeech } from '../lib/speech'
import { ExerciseList } from './ExerciseList'
import { TranslationToggle } from './TranslationToggle'

const TAGS = ['speaker-a', 'speaker-b', 'speaker-c', 'speaker-d']

export function ListeningPanel({
  task,
  storageKey,
  day,
  blockId,
  translation,
}: {
  task: ListeningTask
  storageKey: string
  day: string
  blockId: string
  translation?: string
}) {
  const [showTranscript, setShowTranscript] = useState(false)
  const speakers = [...new Set(task.lines.map((line) => line.speaker))]

  useEffect(() => () => stopSpeech(), [])

  return (
    <div className="stack">
      <div className="content-panel">
        <h3>Audio</h3>
        <div className="row">
          <button className="btn-ghost" type="button" onClick={() => void speakDialogue(task.lines)}>
            Escuchar el audio de la clase
          </button>
        </div>
        <p className="muted">{task.tipEs}</p>
        {task.externalUrl && (
          <a href={task.externalUrl} target="_blank" rel="noreferrer">
            {task.externalLabel}
          </a>
        )}
        <button className="text-toggle" type="button" onClick={() => setShowTranscript((value) => !value)}>
          {showTranscript ? 'Ocultar transcripción' : 'Ver transcripción'}
        </button>
        {showTranscript && (
          <div className="transcript">
            {task.lines.map((line, index) => (
              <div key={`${line.speaker}-${index}`} className="transcript-line">
                <span className={`speaker-tag ${TAGS[speakers.indexOf(line.speaker) % TAGS.length]}`}>{line.speaker}</span>
                <p>{line.text}</p>
                <button
                  className="icon-btn"
                  type="button"
                  aria-label={`Repetir la línea de ${line.speaker}`}
                  onClick={() => void speakListeningLine(line, task.lines)}
                >
                  <Volume2 size={16} />
                </button>
              </div>
            ))}
            {translation && <TranslationToggle text={translation} />}
          </div>
        )}
      </div>
      <ExerciseList storageKey={storageKey} day={day} blockId={blockId} exercises={task.questions} />
    </div>
  )
}
