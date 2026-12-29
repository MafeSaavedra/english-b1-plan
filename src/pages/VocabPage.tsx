import { useState } from 'react'
import { bogotaToday, weekNumber } from '../lib/dates'
import { weeklyWords } from '../content/vocabPlan'
import { useProgress } from '../store/progress'
import { SpeakButton } from '../components/SpeakButton'

export function VocabPage() {
  const known = useProgress((state) => state.knownWordIds)
  const learned = useProgress((state) => state.learnedWordIds)
  const personal = useProgress((state) => state.personalWords)
  const markKnown = useProgress((state) => state.markKnown)
  const markLearned = useProgress((state) => state.markLearned)
  const addPersonalWord = useProgress((state) => state.addPersonalWord)
  const removePersonalWord = useProgress((state) => state.removePersonalWord)
  const planStart = useProgress((state) => state.settings.planStart)
  const today = bogotaToday()
  const week = Math.max(1, weekNumber(today < planStart ? planStart : today, planStart))
  const words = weeklyWords(week, known)
  const [form, setForm] = useState({ word: '', meaning: '', example: '', source: '' })

  return (
    <div className="stack">
      <div>
        <p className="kicker">Semana {week}</p>
        <h1>Vocabulario</h1>
        <p className="muted">Si marcas “Ya me la sé”, esa palabra no vuelve a salir. Siempre verás al menos 15 palabras nuevas.</p>
      </div>
      <div className="grid-cards">
        {words.map((word) => (
          <article key={word.id} className="card word-card">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2>{word.word}</h2>
              <SpeakButton text={word.word} />
            </div>
            <p className="muted">
              {word.pos.charAt(0).toUpperCase() + word.pos.slice(1)} · {word.topic}
            </p>
            <p>{word.meaningEs.charAt(0).toLocaleUpperCase('es-CO') + word.meaningEs.slice(1)}</p>
            <p>{word.example}</p>
            <SpeakButton text={word.example} />
            <div className="row">
              <button className="btn-ghost" type="button" onClick={() => markKnown(word.id)}>
                Ya me la sé
              </button>
              <button className="btn" type="button" onClick={() => markLearned(word.id)}>
                {learned.includes(word.id) ? 'Aprendida' : 'Marcar aprendida'}
              </button>
            </div>
          </article>
        ))}
      </div>
      <article className="card stack">
        <h2>Mi lista personal</h2>
        <p className="muted">Guarda aquí las palabras que saques de canciones y videos.</p>
        <input placeholder="Palabra" value={form.word} onChange={(event) => setForm({ ...form, word: event.target.value })} />
        <input placeholder="Significado" value={form.meaning} onChange={(event) => setForm({ ...form, meaning: event.target.value })} />
        <input placeholder="Oración" value={form.example} onChange={(event) => setForm({ ...form, example: event.target.value })} />
        <input placeholder="Fuente o enlace" value={form.source} onChange={(event) => setForm({ ...form, source: event.target.value })} />
        <button
          className="btn"
          type="button"
          onClick={() => {
            if (!form.word.trim()) return
            addPersonalWord(form)
            setForm({ word: '', meaning: '', example: '', source: '' })
          }}
        >
          Guardar palabra
        </button>
        {personal.map((word) => (
          <div key={word.id} className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <strong>{word.word}</strong> · {word.meaning}
              <div className="muted">{word.example}</div>
              {word.source && (
                <a href={word.source} target="_blank" rel="noreferrer">
                  {word.source}
                </a>
              )}
            </div>
            <button className="btn-ghost" type="button" onClick={() => removePersonalWord(word.id)}>
              Quitar
            </button>
          </div>
        ))}
      </article>
    </div>
  )
}
