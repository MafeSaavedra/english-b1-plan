import { EXAM_OVERVIEW, SCALE_NOTES, SPEAKING_CRITERIA, WRITING_CRITERIA } from '../content/exam'
import { RESOURCES } from '../content/resources'

export function ExamPage() {
  return (
    <div className="stack">
      <div>
        <p className="kicker">{EXAM_OVERVIEW.alsoKnownAs}</p>
        <h1>{EXAM_OVERVIEW.name}</h1>
        <p className="muted">Meta de este plan: {EXAM_OVERVIEW.targetScale} en la Cambridge English Scale.</p>
      </div>
      <div className="grid-cards">
        {EXAM_OVERVIEW.papers.map((paper) => (
          <article key={paper.name} className="card">
            <h2>{paper.name}</h2>
            <p>
              {paper.time.charAt(0).toLocaleUpperCase('es-CO') + paper.time.slice(1)} · {paper.parts}
            </p>
            <p className="muted">{paper.detail}</p>
          </article>
        ))}
      </div>
      <article className="card stack">
        <h2>Criterios de Writing</h2>
        {WRITING_CRITERIA.map((item) => (
          <p key={item.name}>
            <strong>
              {item.name} · {item.es}.
            </strong>{' '}
            {item.detail}
          </p>
        ))}
      </article>
      <article className="card stack">
        <h2>Criterios de Speaking</h2>
        <p>{SPEAKING_CRITERIA.join(' · ')}</p>
      </article>
      <article className="card stack">
        <h2>Cambridge English Scale</h2>
        {SCALE_NOTES.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </article>
      <article className="card stack">
        <h2>Recursos oficiales</h2>
        {Object.values(RESOURCES).map((resource) => (
          <p key={resource.url}>
            <a href={resource.url} target="_blank" rel="noreferrer">
              {resource.label}
            </a>
            <span className="muted"> · {resource.noteEs.charAt(0).toLocaleUpperCase('es-CO') + resource.noteEs.slice(1)}</span>
          </p>
        ))}
      </article>
    </div>
  )
}
