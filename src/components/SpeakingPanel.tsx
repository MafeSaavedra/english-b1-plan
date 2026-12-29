import { useEffect, useRef, useState } from 'react'
import type { SpeakingTask } from '../types'

export function SpeakingPanel({ task }: { task: SpeakingTask }) {
  const [left, setLeft] = useState(task.seconds)
  const [running, setRunning] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          setRunning(false)
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  async function toggleRecord() {
    if (recorder.current && recorder.current.state === 'recording') {
      recorder.current.stop()
      return
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const media = new MediaRecorder(stream)
    chunks.current = []
    media.ondataavailable = (event) => chunks.current.push(event.data)
    media.onstop = () => {
      const blob = new Blob(chunks.current, { type: 'audio/webm' })
      setAudioUrl(URL.createObjectURL(blob))
      stream.getTracks().forEach((track) => track.stop())
    }
    recorder.current = media
    media.start()
  }

  return (
    <div className="stack">
      <p className="muted">{task.tipEs}</p>
      <ol>
        {task.prompts.map((prompt) => (
          <li key={prompt}>{prompt}</li>
        ))}
      </ol>
      <div className="row">
        <strong>
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
        </strong>
        <button className="btn" type="button" onClick={() => setRunning((value) => !value)}>
          {running ? 'Pausar' : 'Empezar'}
        </button>
        <button
          className="btn-ghost"
          type="button"
          onClick={() => {
            setRunning(false)
            setLeft(task.seconds)
          }}
        >
          Reiniciar
        </button>
        <button className="btn-ghost" type="button" onClick={() => void toggleRecord()}>
          Grabar / detener
        </button>
      </div>
      {audioUrl && <audio controls src={audioUrl} />}
    </div>
  )
}
