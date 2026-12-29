import { Link } from 'react-router-dom'
import { bogotaToday, daysBetween, formatLongEs, formatLongEsLine, weekNumber } from '../lib/dates'
import { buildPlan } from '../content/buildPlan'
import { weeklyWords } from '../content/vocabPlan'
import { useProgress } from '../store/progress'

export function HomePage() {
  const planStart = useProgress((state) => state.settings.planStart)
  const examDate = useProgress((state) => state.settings.examDate)
  const known = useProgress((state) => state.knownWordIds)
  const completedDays = useProgress((state) => state.completedDays)
  const today = bogotaToday()
  const plan = buildPlan(planStart, examDate)
  const todayPlan = plan.find((day) => day.date === today)
  const next = plan.find((day) => day.date >= today) ?? plan[plan.length - 1]
  const words = weeklyWords(Math.max(1, weekNumber(today < planStart ? planStart : today, planStart)), known)
  const daysLeft = Math.max(0, daysBetween(today, examDate))

  return (
    <div className="stack">
      <section>
        <p className="kicker">Cambridge B1 Preliminary</p>
        <h1>Buenas noches, Mafe</h1>
        <p className="muted">
          Clases de 8:00 a 10:00 p. m. Meta: 170, Pass with Distinction. Faltan {daysLeft} días.
        </p>
      </section>
      <div className="grid-cards">
        <article className="card stat">
          <span className="muted">Cuenta atrás</span>
          <strong>{daysLeft}</strong>
          <span>Días hasta el {formatLongEs(examDate)}</span>
        </article>
        <article className="card stat">
          <span className="muted">Días completados</span>
          <strong>{completedDays.length}</strong>
          <span>De {plan.length} en el plan</span>
        </article>
        <article className="card stat">
          <span className="muted">Palabras de la semana</span>
          <strong>{words.length}</strong>
          <span>Nuevas, sin las que ya sabes</span>
        </article>
      </div>
      <article className="card stack">
        <p className="kicker">{todayPlan ? 'Hoy' : 'Siguiente sesión'}</p>
        <h2>{(todayPlan ?? next).titleEs}</h2>
        <p>{formatLongEsLine((todayPlan ?? next).date)}</p>
        <p className="muted">{(todayPlan ?? next).goalEs}</p>
        <Link className="btn" to={`/dia/${(todayPlan ?? next).date}`}>
          Abrir la línea de tiempo
        </Link>
      </article>
    </div>
  )
}
