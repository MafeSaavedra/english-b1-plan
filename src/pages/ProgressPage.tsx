import { addDays, bogotaToday, dayIndex, daysBetween } from '../lib/dates'
import { buildPlan } from '../content/buildPlan'
import { useProgress } from '../store/progress'
import { gradeLabel } from '../lib/scale'

export function ProgressPage() {
  const planStart = useProgress((state) => state.settings.planStart)
  const examDate = useProgress((state) => state.settings.examDate)
  const completedDays = useProgress((state) => state.completedDays)
  const quizResults = useProgress((state) => state.quizResults)
  const mockScores = useProgress((state) => state.mockScores)
  const learned = useProgress((state) => state.learnedWordIds)
  const known = useProgress((state) => state.knownWordIds)
  const personal = useProgress((state) => state.personalWords)
  const learnedChunks = useProgress((state) => state.learnedChunkIds)
  const knownChunks = useProgress((state) => state.knownChunkIds)
  const personalChunks = useProgress((state) => state.personalChunks)
  const plan = buildPlan(planStart, examDate)
  const today = bogotaToday()
  const streak = computeStreak(completedDays, String(Math.max(0, dayIndex(planStart, today))))
  const latestScale = mockScores[0]?.scale

  return (
    <div className="stack">
      <div>
        <p className="kicker">Progreso</p>
        <h1>Tu camino a 170</h1>
      </div>
      <div className="grid-cards">
        <article className="card stat">
          <span className="muted">Días para el examen</span>
          <strong>{Math.max(0, daysBetween(today, examDate))}</strong>
        </article>
        <article className="card stat">
          <span className="muted">Clases y días hechos</span>
          <strong>{completedDays.length}</strong>
          <span>De {plan.length}</span>
        </article>
        <article className="card stat">
          <span className="muted">Racha</span>
          <strong>{streak}</strong>
          <span>Días seguidos</span>
        </article>
        <article className="card stat">
          <span className="muted">Palabras</span>
          <strong>{learned.length + known.length}</strong>
          <span>En tu lista personal: {personal.length}</span>
        </article>
        <article className="card stat">
          <span className="muted">Chunks</span>
          <strong>{learnedChunks.length + knownChunks.length}</strong>
          <span>En tu lista personal de chunks: {personalChunks.length}</span>
        </article>
      </div>
      <article className="card stack">
        <h2>Quizzes y exámenes escritos</h2>
        {quizResults.length === 0 && <p className="muted">Aún no hay resultados.</p>}
        {quizResults.slice(0, 12).map((result) => (
          <div key={`${result.day}-${result.blockId}-${result.at}`}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span>
                {labelForDay(planStart, result.dayIndex ?? Number(result.day), result.day)} · {result.score}/{result.total}
              </span>
              <span>{Math.round((result.score / result.total) * 100)}%</span>
            </div>
            <div className="progress-bar">
              <span style={{ width: `${(result.score / result.total) * 100}%` }} />
            </div>
          </div>
        ))}
      </article>
      <article className="card stack">
        <h2>Simulacros</h2>
        {latestScale && (
          <p>
            Última estimación: {latestScale} · {gradeLabel(latestScale)}
          </p>
        )}
        {mockScores.length === 0 && <p className="muted">Registra un puntaje desde un día de simulacro.</p>}
        {mockScores.map((score) => (
          <p key={score.id}>
            {labelForDay(planStart, score.dayIndex ?? 0, score.date)} · {score.paper}: {score.raw}/{score.max} → Escala {score.scale} ({gradeLabel(score.scale)})
          </p>
        ))}
      </article>
    </div>
  )
}

function computeStreak(days: string[], today: string): number {
  const set = new Set(days)
  let cursor = set.has(today) ? Number(today) : Number(today) - 1
  let streak = 0
  while (cursor >= 0 && set.has(String(cursor))) {
    streak += 1
    cursor -= 1
  }
  return streak
}

function labelForDay(planStart: string, index: number, fallback: string): string {
  if (Number.isFinite(index) && index >= 0) return addDays(planStart, index)
  return fallback
}
