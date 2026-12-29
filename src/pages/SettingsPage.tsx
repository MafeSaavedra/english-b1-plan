import { useProgress } from '../store/progress'
import { DEFAULT_EXAM_DATE } from '../lib/dates'

export function SettingsPage() {
  const settings = useProgress((state) => state.settings)
  const setSettings = useProgress((state) => state.setSettings)
  const resetAll = useProgress((state) => state.resetAll)

  return (
    <div className="stack">
      <div>
        <p className="kicker">Ajustes</p>
        <h1>Tu plan</h1>
      </div>
      <article className="card stack">
        <label>
          Fecha del examen
          <input
            type="date"
            value={settings.examDate}
            onChange={(event) => setSettings({ examDate: event.target.value || DEFAULT_EXAM_DATE })}
          />
        </label>
        <p className="muted">El calendario, la cuenta atrás y el último simulacro se adaptan a esta fecha.</p>
        <label>
          Nombre
          <input type="text" value={settings.studentName} onChange={(event) => setSettings({ studentName: event.target.value })} />
        </label>
        <button className="btn-ghost" type="button" onClick={() => resetAll()}>
          Borrar progreso local
        </button>
      </article>
    </div>
  )
}
