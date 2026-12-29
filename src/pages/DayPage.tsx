import { Link, useParams } from 'react-router-dom'
import { dayIndex, dayKey, formatLongEsLine } from '../lib/dates'
import { getDay } from '../content/buildPlan'
import { useProgress } from '../store/progress'
import { ExerciseList } from '../components/ExerciseList'
import { SpeakButton } from '../components/SpeakButton'
import { SpeakingPanel } from '../components/SpeakingPanel'
import { WritingPanel } from '../components/WritingPanel'
import { ListeningPanel } from '../components/ListeningPanel'
import { TranslationToggle } from '../components/TranslationToggle'
import { ModelAnswer } from '../components/ModelAnswer'
import { PracticeBox } from '../components/PracticeBox'
import { estimateScale } from '../lib/scale'
import { useState } from 'react'

export function DayPage() {
  const { date = '' } = useParams()
  const planStart = useProgress((state) => state.settings.planStart)
  const examDate = useProgress((state) => state.settings.examDate)
  const progressKey = dayKey(dayIndex(planStart, date))
  const completedBlocks = useProgress((state) => state.completedBlocks[progressKey])
  const completedDays = useProgress((state) => state.completedDays)
  const toggleBlock = useProgress((state) => state.toggleBlock)
  const markDayDone = useProgress((state) => state.markDayDone)
  const saveMock = useProgress((state) => state.saveMock)
  const day = getDay(planStart, examDate, date)
  const [raw, setRaw] = useState<Record<string, string>>({})

  if (!day) {
    return (
      <div className="card">
        <h1>Día fuera del plan</h1>
        <Link to="/calendario">Volver al calendario</Link>
      </div>
    )
  }

  return (
    <div className="stack">
      <div>
        <p className="kicker">
          Semana {day.week} · {day.kind === 'class' ? 'Clase' : day.kind === 'homework' ? 'Tarea' : day.kind === 'mock' ? 'Simulacro' : 'Examen'}
        </p>
        <h1>{day.titleEs}</h1>
        <p className="muted">{formatLongEsLine(day.date)}</p>
        <p>{day.goalEs}</p>
      </div>
      <div className="timeline">
        {day.blocks.map((block) => {
          const key = `${progressKey}:${block.id}`
          const done = (completedBlocks ?? []).includes(block.id)
          return (
            <article key={block.id} className="card block">
              <div className="time">
                {block.start}
                <div className="muted">{block.end}</div>
              </div>
              <div className="stack">
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <h2>{block.title}</h2>
                  <label className="row">
                    <input type="checkbox" checked={done} onChange={() => toggleBlock(progressKey, block.id)} />
                    Hecho
                  </label>
                </div>
                {block.stepsEs && (
                  <section className="task-panel">
                    <h3>Qué hacer</h3>
                    <ol>
                      {block.stepsEs.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </section>
                )}
                {block.explanation && (
                  <section className="content-panel">
                    <h3>Contenido en inglés</h3>
                    <p>{block.explanation}</p>
                    <SpeakButton text={block.explanation} />
                    {block.explanationTranslationEs && <TranslationToggle text={block.explanationTranslationEs} />}
                  </section>
                )}
                {block.exercises && (
                  <ExerciseList storageKey={key} day={progressKey} blockId={block.id} exercises={block.exercises} />
                )}
                {block.listening && (
                  <ListeningPanel
                    task={block.listening}
                    storageKey={`${key}-listen`}
                    day={progressKey}
                    blockId={`${block.id}-listen`}
                    translation={block.listeningTranslationEs}
                  />
                )}
                {block.reading && (
                  <section className="content-panel">
                    <h3>{block.reading.title}</h3>
                    <p>{block.reading.text}</p>
                    {block.readingTranslationEs && <TranslationToggle text={block.readingTranslationEs} />}
                    <ExerciseList
                      storageKey={`${key}-read`}
                      day={progressKey}
                      blockId={`${block.id}-read`}
                      exercises={block.reading.questions}
                    />
                  </section>
                )}
                {block.speaking && (
                  <section className="content-panel">
                    <h3>Speaking</h3>
                    <SpeakingPanel task={block.speaking} />
                    {block.speakingTranslationEs && <TranslationToggle text={block.speakingTranslationEs} />}
                  </section>
                )}
                {block.writing && (
                  <section className="content-panel">
                    <h3>Writing</h3>
                    <WritingPanel storageKey={key} task={block.writing} />
                    {block.writingTranslationEs && <TranslationToggle text={block.writingTranslationEs} />}
                  </section>
                )}
                {block.vocabTask && (
                  <section className="content-panel">
                    <p>{block.vocabTask.instructionsEs}</p>
                    <a href={block.vocabTask.searchUrl} target="_blank" rel="noreferrer">
                      Buscar: {block.vocabTask.searchQuery}
                    </a>
                    <Link to="/vocabulario">Abrir mi lista de palabras</Link>
                  </section>
                )}
                {block.mock && (
                  <div className="stack">
                    {block.mock.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                    <label>
                      Puntaje de {block.mock.paper}
                      <input
                        type="number"
                        min={0}
                        max={block.mock.maxScore}
                        value={raw[block.id] ?? ''}
                        onChange={(event) => setRaw({ ...raw, [block.id]: event.target.value })}
                      />
                    </label>
                    <button
                      className="btn"
                      type="button"
                      onClick={() => {
                        const value = Number(raw[block.id] ?? 0)
                        saveMock({
                          id: `${progressKey}-${block.mock?.paper}`,
                          date: day.date,
                          dayIndex: Number(progressKey),
                          paper: block.mock!.paper,
                          raw: value,
                          max: block.mock!.maxScore,
                          scale: estimateScale(block.mock!.paper, value, block.mock!.maxScore),
                        })
                      }}
                    >
                      Guardar puntaje
                    </button>
                  </div>
                )}
                {block.links && !block.mock && (
                  <div className="stack">
                    {block.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
                {block.homeworkBriefEs && <p>{block.homeworkBriefEs}</p>}
                {block.modelAnswer && <ModelAnswer text={block.modelAnswer} />}
                {block.writeBox && (
                  <PracticeBox storageKey={`${key}-notes`} label="Escribe aquí tu respuesta" />
                )}
              </div>
            </article>
          )
        })}
      </div>
      <button className="btn" type="button" onClick={() => markDayDone(progressKey, !completedDays.includes(progressKey))}>
        {completedDays.includes(progressKey) ? 'Marcar día como pendiente' : 'Marcar el día como hecho'}
      </button>
    </div>
  )
}
