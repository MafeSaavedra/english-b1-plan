import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { addDays, bogotaToday, dayIndex, dayKey, monthLabel, parseISO, startOfWeekMonday, toISO } from '../lib/dates'
import { buildPlan } from '../content/buildPlan'
import { useProgress } from '../store/progress'

export function CalendarPage() {
  const planStart = useProgress((state) => state.settings.planStart)
  const examDate = useProgress((state) => state.settings.examDate)
  const completedDays = useProgress((state) => state.completedDays)
  const today = bogotaToday()
  const plan = useMemo(() => buildPlan(planStart, examDate), [planStart, examDate])
  const byDate = useMemo(() => Object.fromEntries(plan.map((day) => [day.date, day])), [plan])
  const [cursor, setCursor] = useState(today < planStart ? planStart : today)
  const [view, setView] = useState<'month' | 'week'>('month')
  const date = parseISO(cursor)
  const year = date.getUTCFullYear()
  const month = date.getUTCMonth()

  const monthStart = toISO(new Date(Date.UTC(year, month, 1)))
  const gridStart = startOfWeekMonday(monthStart)
  const monthCells = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index))
  const weekStart = startOfWeekMonday(cursor)
  const weekCells = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index))
  const cells = view === 'month' ? monthCells : weekCells

  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <p className="kicker">Calendario</p>
          <h1>{view === 'month' ? monthLabel(year, month) : 'Semana'}</h1>
        </div>
        <div className="row">
          <button className="btn-ghost" type="button" onClick={() => setView(view === 'month' ? 'week' : 'month')}>
            {view === 'month' ? 'Vista semana' : 'Vista mes'}
          </button>
          <button className="btn-ghost" type="button" onClick={() => setCursor(addDays(cursor, view === 'month' ? -28 : -7))}>
            Anterior
          </button>
          <button className="btn-ghost" type="button" onClick={() => setCursor(today)}>
            Hoy
          </button>
          <button className="btn-ghost" type="button" onClick={() => setCursor(addDays(cursor, view === 'month' ? 28 : 7))}>
            Siguiente
          </button>
        </div>
      </div>
      <div className="row">
        <span className="chip class">Clase</span>
        <span className="chip homework">Tarea</span>
        <span className="chip mock">Simulacro</span>
        <span className="chip exam">Examen</span>
      </div>
      <div className="calendar-grid">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((label) => (
          <div key={label} className="cal-head">
            {label}
          </div>
        ))}
        {cells.map((iso) => {
          const day = byDate[iso]
          const inMonth = view === 'week' || parseISO(iso).getUTCMonth() === month
          const className = [
            'cal-cell',
            iso === today ? 'today' : '',
            !day || !inMonth ? 'out' : '',
            completedDays.includes(dayKey(dayIndex(planStart, iso))) ? 'done' : '',
          ].join(' ')
          const content = (
            <>
              <strong>{parseISO(iso).getUTCDate()}</strong>
              {day && inMonth && (
                <span className={`chip ${day.kind}`} title={labelFor(day.kind)}>
                  <span className="chip-label">{labelFor(day.kind)}</span>
                </span>
              )}
            </>
          )
          return day && inMonth ? (
            <Link key={iso} to={`/dia/${iso}`} className={className} style={{ textDecoration: 'none', color: 'inherit' }}>
              {content}
            </Link>
          ) : (
            <div key={iso} className={className}>
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function labelFor(kind: string) {
  if (kind === 'class') return 'Clase'
  if (kind === 'homework') return 'Tarea'
  if (kind === 'mock') return 'Simulacro'
  if (kind === 'exam') return 'Examen'
  return kind
}
