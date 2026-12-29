import { addDays, weekdayUTC } from '../lib/dates'
import { RESOURCES } from './resources'
import type { MockPaper } from '../types'

export interface MockEvent {
  date: string
  titleEs: string
  papers: MockPaper[]
}

function nearestStudyDay(iso: string, planStart: string, examDate: string): string {
  let cursor = iso
  if (cursor < planStart) cursor = planStart
  if (cursor > examDate) cursor = examDate
  return cursor
}

function firstSaturdayOnOrAfter(iso: string): string {
  let cursor = iso
  while (weekdayUTC(cursor) !== 6) cursor = addDays(cursor, 1)
  return cursor
}

export function mockSchedule(planStart: string, examDate: string): MockEvent[] {
  const events: MockEvent[] = []
  const diagnostic = nearestStudyDay(firstSaturdayOnOrAfter(planStart), planStart, examDate)
  if (diagnostic < examDate) {
    events.push({
      date: diagnostic,
      titleEs: 'Diagnóstico de la semana 1',
      papers: [
        {
          paper: 'Diagnostic',
          maxScore: 25,
          links: [RESOURCES.testYourEnglish, RESOURCES.preparation],
          instructionsEs:
            'Haz Test Your English con calma. Luego abre la página oficial de preparación y mira el formato. Anota tu puntaje del test corto.',
        },
      ],
    })
  }

  const papersCycle: MockPaper['paper'][] = ['Reading', 'Listening', 'Writing']
  papersCycle.forEach((paper, index) => {
    const date = addDays(planStart, 35 + index * 28)
    if (date >= examDate || date >= '2027-05-01') return
    events.push({
      date: nearestStudyDay(date, planStart, examDate),
      titleEs: `Simulacro mensual: ${paper}`,
      papers: [paperFor(paper)],
    })
  })

  let cursor = '2027-05-01'
  if (cursor < planStart) cursor = planStart
  let toggle = 0
  while (cursor < examDate && cursor <= addDays(examDate, -8)) {
    const paper = toggle % 2 === 0 ? 'Reading' : 'Listening'
    events.push({
      date: nearestStudyDay(cursor, planStart, examDate),
      titleEs: `Simulacro de mayo/junio: ${paper}`,
      papers: [paperFor(paper), paperFor(toggle % 2 === 0 ? 'Writing' : 'Speaking')],
    })
    toggle += 1
    cursor = addDays(cursor, 14)
  }

  const last = addDays(examDate, -7)
  if (last >= planStart && last < examDate) {
    events.push({
      date: nearestStudyDay(last, planStart, examDate),
      titleEs: 'Último simulacro completo, una semana antes',
      papers: [paperFor('Reading'), paperFor('Writing'), paperFor('Listening'), paperFor('Speaking')],
    })
  }

  const unique = new Map<string, MockEvent>()
  for (const event of events) {
    if (event.date === examDate) continue
    if (weekdayUTC(event.date) >= 0) unique.set(event.date, event)
  }
  return [...unique.values()].sort((a, b) => a.date.localeCompare(b.date))
}

function paperFor(paper: MockPaper['paper']): MockPaper {
  if (paper === 'Reading') {
    return {
      paper,
      maxScore: 32,
      links: [RESOURCES.digitalReading, RESOURCES.samplePapers, RESOURCES.readingKey],
      instructionsEs:
        'Haz la muestra digital de Reading en 45 minutos. Luego corrige con la clave oficial y registra tu puntaje sobre 32.',
    }
  }
  if (paper === 'Listening') {
    return {
      paper,
      maxScore: 25,
      links: [RESOURCES.digitalListening, RESOURCES.listeningKey, RESOURCES.listeningTape, RESOURCES.handbookAudio],
      instructionsEs:
        'Haz la muestra digital de Listening. Oye cada audio con atención. Corrige con la clave y registra tu puntaje sobre 25.',
    }
  }
  if (paper === 'Writing') {
    return {
      paper,
      maxScore: 40,
      links: [RESOURCES.digitalWriting, RESOURCES.writeImprove, RESOURCES.handbook],
      instructionsEs:
        'Haz la muestra de Writing en 45 minutos: email + article o story. Pasa tus textos por Write & Improve y autoevalúa con Content, Communicative Achievement, Organisation y Language. Estima un puntaje sobre 40.',
    }
  }
  return {
    paper: 'Speaking',
    maxScore: 30,
    links: [RESOURCES.speakingComments, RESOURCES.preparation, RESOURCES.handbook],
    instructionsEs:
      'Lee los comentarios de la prueba oral de muestra. Luego grábate haciendo las 4 partes: entrevista, foto, discusión y conversación. Autoevalúa sobre 30.',
  }
}
