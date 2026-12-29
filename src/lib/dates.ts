export const DEFAULT_PLAN_START = '2026-12-30'
export const LEGACY_PLAN_START = '2027-01-04'
export const DEFAULT_EXAM_DATE = '2027-06-12'
export const TIMEZONE = 'America/Bogota'

export function capitalizeLine(text: string): string {
  if (!text) return text
  return text.charAt(0).toLocaleUpperCase('es-CO') + text.slice(1)
}

export function bogotaToday(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

export function toISO(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function addDays(iso: string, days: number): string {
  const date = parseISO(iso)
  date.setUTCDate(date.getUTCDate() + days)
  return toISO(date)
}

export function weekdayUTC(iso: string): number {
  return parseISO(iso).getUTCDay()
}

export function eachDay(start: string, end: string): string[] {
  const days: string[] = []
  let cursor = start
  while (cursor <= end) {
    days.push(cursor)
    cursor = addDays(cursor, 1)
  }
  return days
}

export function daysBetween(from: string, to: string): number {
  return Math.round((parseISO(to).getTime() - parseISO(from).getTime()) / 86400000)
}

export function formatLongEs(iso: string): string {
  return new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parseISO(iso))
}

export function formatLongEsLine(iso: string): string {
  return capitalizeLine(formatLongEs(iso))
}

export function formatShortEs(iso: string): string {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(parseISO(iso))
}

export function monthLabel(year: number, monthIndex: number): string {
  return capitalizeLine(
    new Intl.DateTimeFormat('es-CO', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, monthIndex, 1))),
  )
}

export function startOfWeekMonday(iso: string): string {
  const day = weekdayUTC(iso)
  const offset = day === 0 ? -6 : 1 - day
  return addDays(iso, offset)
}

export function weekNumber(iso: string, planStart: string): number {
  return Math.floor(daysBetween(planStart, iso) / 7) + 1
}

export function dayIndex(planStart: string, iso: string): number {
  return daysBetween(planStart, iso)
}

export function dayKey(index: number): string {
  return String(index)
}

export function isClassDay(iso: string): boolean {
  const day = weekdayUTC(iso)
  return day === 1 || day === 3 || day === 5
}
