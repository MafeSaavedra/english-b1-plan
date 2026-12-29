type Paper = 'Reading' | 'Writing' | 'Listening' | 'Speaking' | 'Diagnostic'

const TABLES: Record<Exclude<Paper, 'Diagnostic'>, Array<[number, number]>> = {
  Reading: [
    [5, 102],
    [13, 120],
    [23, 140],
    [29, 160],
    [32, 170],
  ],
  Writing: [
    [10, 102],
    [16, 120],
    [24, 140],
    [34, 160],
    [40, 170],
  ],
  Listening: [
    [5, 102],
    [11, 120],
    [18, 140],
    [23, 160],
    [25, 170],
  ],
  Speaking: [
    [7, 102],
    [12, 120],
    [18, 140],
    [27, 160],
    [30, 170],
  ],
}

export function estimateScale(paper: Paper, raw: number, max: number): number {
  if (paper === 'Diagnostic') {
    const ratio = max === 0 ? 0 : raw / max
    return Math.round(120 + ratio * 50)
  }
  const table = TABLES[paper]
  const score = Math.max(0, Math.min(raw, table[table.length - 1][0]))
  if (score <= table[0][0]) return table[0][1]
  for (let i = 1; i < table.length; i += 1) {
    const [x1, y1] = table[i - 1]
    const [x2, y2] = table[i]
    if (score <= x2) {
      const t = (score - x1) / (x2 - x1)
      return Math.round(y1 + t * (y2 - y1))
    }
  }
  return 170
}

export function gradeLabel(scale: number): string {
  if (scale >= 170) return 'Distinction'
  if (scale >= 160) return 'Grade A · B2'
  if (scale >= 140) return 'Pass · B1'
  if (scale >= 120) return 'Level A2'
  return 'Por debajo de A2'
}
