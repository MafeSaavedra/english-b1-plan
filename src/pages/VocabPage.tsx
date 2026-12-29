import { useMemo, useState } from 'react'
import { bogotaToday, weekNumber } from '../lib/dates'
import { weeklyWords } from '../content/vocabPlan'
import { CHUNKS } from '../content/chunks'
import { seenChunks, weeklyChunks } from '../content/chunkPlan'
import { useProgress } from '../store/progress'
import { SpeakButton } from '../components/SpeakButton'
import {
  cardFromChunk,
  cardFromPersonal,
  cardFromPersonalChunk,
  cardFromVocab,
  downloadText,
  formatBloomora,
} from '../lib/bloomora'
import { VOCABULARY } from '../content/vocabulary'

type ExportScope = 'week' | 'seen' | 'selected'
type ExportKind = 'words' | 'chunks' | 'both'

export function VocabPage() {
  const known = useProgress((state) => state.knownWordIds)
  const learned = useProgress((state) => state.learnedWordIds)
  const personal = useProgress((state) => state.personalWords)
  const knownChunks = useProgress((state) => state.knownChunkIds)
  const learnedChunks = useProgress((state) => state.learnedChunkIds)
  const personalChunks = useProgress((state) => state.personalChunks)
  const markKnown = useProgress((state) => state.markKnown)
  const markLearned = useProgress((state) => state.markLearned)
  const addPersonalWord = useProgress((state) => state.addPersonalWord)
  const removePersonalWord = useProgress((state) => state.removePersonalWord)
  const markChunkKnown = useProgress((state) => state.markChunkKnown)
  const markChunkLearned = useProgress((state) => state.markChunkLearned)
  const addPersonalChunk = useProgress((state) => state.addPersonalChunk)
  const removePersonalChunk = useProgress((state) => state.removePersonalChunk)
  const planStart = useProgress((state) => state.settings.planStart)
  const today = bogotaToday()
  const week = Math.max(1, weekNumber(today < planStart ? planStart : today, planStart))
  const words = weeklyWords(week, known)
  const excludedChunks = [...knownChunks, ...learnedChunks]
  const chunks = weeklyChunks(week, excludedChunks)
  const [tab, setTab] = useState<'week' | 'bank' | 'personal'>('week')
  const [form, setForm] = useState({ word: '', meaning: '', example: '', source: '' })
  const [chunkForm, setChunkForm] = useState({ chunk: '', meaning: '', example: '', source: '' })
  const [selectedWords, setSelectedWords] = useState<string[]>([])
  const [selectedChunks, setSelectedChunks] = useState<string[]>([])
  const [scope, setScope] = useState<ExportScope>('week')
  const [kind, setKind] = useState<ExportKind>('both')
  const [includePersonal, setIncludePersonal] = useState(true)
  const [toast, setToast] = useState('')

  const seenWords = useMemo(() => {
    const map = new Map<string, (typeof words)[number]>()
    for (let current = 1; current <= week; current += 1) {
      for (const word of weeklyWords(current, known)) map.set(word.id, word)
    }
    return [...map.values()]
  }, [week, known])

  function toggle(list: string[], id: string, setter: (next: string[]) => void) {
    setter(list.includes(id) ? list.filter((item) => item !== id) : [...list, id])
  }

  function exportCards() {
    const cards = []
    if (kind !== 'chunks') {
      const source =
        scope === 'week'
          ? words
          : scope === 'seen'
            ? seenWords
            : VOCABULARY.filter((word) => selectedWords.includes(word.id) && !known.includes(word.id))
      cards.push(...source.filter((word) => !known.includes(word.id)).map(cardFromVocab))
      if (includePersonal) cards.push(...personal.map(cardFromPersonal))
    }
    if (kind !== 'words') {
      const source =
        scope === 'week'
          ? chunks
          : scope === 'seen'
            ? seenChunks(week, excludedChunks)
            : CHUNKS.filter((chunk) => selectedChunks.includes(chunk.id) && !knownChunks.includes(chunk.id))
      cards.push(...source.filter((chunk) => !knownChunks.includes(chunk.id)).map(cardFromChunk))
      if (includePersonal) cards.push(...personalChunks.map(cardFromPersonalChunk))
    }
    return cards
  }

  async function copyExport() {
    const cards = exportCards()
    await navigator.clipboard.writeText(formatBloomora(cards))
    setToast(`Copiado: ${cards.length} palabras`)
    window.setTimeout(() => setToast(''), 2400)
  }

  return (
    <div className="stack">
      <div>
        <p className="kicker">Semana {week}</p>
        <h1>Vocabulario</h1>
        <p className="muted">Si marcas “Ya me la sé” o “Ya me lo sé”, esa palabra o chunk no vuelve a salir.</p>
      </div>
      <div className="row">
        <button className={tab === 'week' ? 'btn' : 'btn-ghost'} type="button" onClick={() => setTab('week')}>
          Semana
        </button>
        <button className={tab === 'bank' ? 'btn' : 'btn-ghost'} type="button" onClick={() => setTab('bank')}>
          Banco de chunks
        </button>
        <button className={tab === 'personal' ? 'btn' : 'btn-ghost'} type="button" onClick={() => setTab('personal')}>
          Listas personales
        </button>
      </div>

      {tab === 'week' && (
        <>
          <h2>Palabras de la semana</h2>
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
                <label className="row">
                  <input
                    type="checkbox"
                    checked={selectedWords.includes(word.id)}
                    onChange={() => toggle(selectedWords, word.id, setSelectedWords)}
                  />
                  Seleccionar
                </label>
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

          <h2>Chunks de la semana</h2>
          <p className="muted">Cinco chunks variados: funciones distintas y contextos distintos.</p>
          <div className="grid-cards">
            {chunks.map((chunk) => (
              <article key={chunk.id} className="card word-card">
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <h2>{chunk.chunk}</h2>
                  <SpeakButton text={chunk.chunk} />
                </div>
                <p className="muted">
                  {chunk.functionEs} · {chunk.contextEs} · {chunk.level}
                </p>
                <p>{chunk.meaningEs}</p>
                {chunk.variants && <p className="muted">Variante: {chunk.variants}</p>}
                {chunk.examples.map((example) => (
                  <div key={example.en} className="stack">
                    <div className="row">
                      <p>{example.en}</p>
                      <SpeakButton text={example.en} />
                    </div>
                    <p className="muted">{example.es}</p>
                  </div>
                ))}
                <label className="row">
                  <input
                    type="checkbox"
                    checked={selectedChunks.includes(chunk.id)}
                    onChange={() => toggle(selectedChunks, chunk.id, setSelectedChunks)}
                  />
                  Seleccionar
                </label>
                <div className="row">
                  <button className="btn-ghost" type="button" onClick={() => markChunkKnown(chunk.id)}>
                    Ya me lo sé
                  </button>
                  <button className="btn" type="button" onClick={() => markChunkLearned(chunk.id)}>
                    {learnedChunks.includes(chunk.id) ? 'Aprendido' : 'Marcar aprendido'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === 'bank' && (
        <div className="grid-cards">
          {CHUNKS.filter((chunk) => !knownChunks.includes(chunk.id)).map((chunk) => (
            <article key={chunk.id} className="card word-card">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <h2>{chunk.chunk}</h2>
                <SpeakButton text={chunk.chunk} />
              </div>
              <p className="muted">
                {chunk.functionEs} · {chunk.contextEs} · {chunk.level}
              </p>
              <p>{chunk.meaningEs}</p>
              {chunk.variants && <p className="muted">Variante: {chunk.variants}</p>}
              {chunk.examples.map((example) => (
                <div key={example.en} className="stack">
                  <div className="row">
                    <p>{example.en}</p>
                    <SpeakButton text={example.en} />
                  </div>
                  <p className="muted">{example.es}</p>
                </div>
              ))}
              <button className="btn-ghost" type="button" onClick={() => markChunkKnown(chunk.id)}>
                Ya me lo sé
              </button>
            </article>
          ))}
        </div>
      )}

      {tab === 'personal' && (
        <>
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
                </div>
                <button className="btn-ghost" type="button" onClick={() => removePersonalWord(word.id)}>
                  Quitar
                </button>
              </div>
            ))}
          </article>
          <article className="card stack">
            <h2>Mis chunks personales</h2>
            <p className="muted">Guarda aquí los chunks que oigas en canciones o YouTube.</p>
            <input placeholder="Chunk" value={chunkForm.chunk} onChange={(event) => setChunkForm({ ...chunkForm, chunk: event.target.value })} />
            <input placeholder="Significado" value={chunkForm.meaning} onChange={(event) => setChunkForm({ ...chunkForm, meaning: event.target.value })} />
            <input placeholder="Oración" value={chunkForm.example} onChange={(event) => setChunkForm({ ...chunkForm, example: event.target.value })} />
            <input placeholder="Fuente o enlace" value={chunkForm.source} onChange={(event) => setChunkForm({ ...chunkForm, source: event.target.value })} />
            <button
              className="btn"
              type="button"
              onClick={() => {
                if (!chunkForm.chunk.trim()) return
                addPersonalChunk(chunkForm)
                setChunkForm({ chunk: '', meaning: '', example: '', source: '' })
              }}
            >
              Guardar chunk
            </button>
            {personalChunks.map((chunk) => (
              <div key={chunk.id} className="row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <strong>{chunk.chunk}</strong> · {chunk.meaning}
                  <div className="muted">{chunk.example}</div>
                </div>
                <button className="btn-ghost" type="button" onClick={() => removePersonalChunk(chunk.id)}>
                  Quitar
                </button>
              </div>
            ))}
          </article>
        </>
      )}

      <article className="card stack">
        <h2>Copiar para Bloomora</h2>
        <p className="muted">Exporta solo lo que no marcaste como sabido.</p>
        <p>SHORT es una pista en inglés para recordar, sin la traducción. MEANING es el significado en español.</p>
        <label className="row">
          <input type="radio" checked={scope === 'week'} onChange={() => setScope('week')} />
          Palabras y chunks de la semana
        </label>
        <label className="row">
          <input type="radio" checked={scope === 'seen'} onChange={() => setScope('seen')} />
          Lo visto hasta ahora
        </label>
        <label className="row">
          <input type="radio" checked={scope === 'selected'} onChange={() => setScope('selected')} />
          Solo lo seleccionado
        </label>
        <label className="row">
          <input type="radio" checked={kind === 'words'} onChange={() => setKind('words')} />
          Solo palabras
        </label>
        <label className="row">
          <input type="radio" checked={kind === 'chunks'} onChange={() => setKind('chunks')} />
          Solo chunks
        </label>
        <label className="row">
          <input type="radio" checked={kind === 'both'} onChange={() => setKind('both')} />
          Palabras y chunks
        </label>
        <label className="row">
          <input type="checkbox" checked={includePersonal} onChange={() => setIncludePersonal((value) => !value)} />
          Incluir listas personales
        </label>
        <div className="row">
          <button className="btn" type="button" onClick={() => void copyExport()}>
            Copiar para Bloomora
          </button>
          <button
            className="btn-ghost"
            type="button"
            onClick={() => downloadText('bloomora-flashcards.txt', formatBloomora(exportCards()))}
          >
            Descargar .txt
          </button>
        </div>
      </article>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
