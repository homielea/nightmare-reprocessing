import type { Dream } from '../types'
import { detectOverlaps } from './overlaps'

export type WeekPoint = {
  weekStart: string
  label: string
  aDreams: number
  bDreams: number
  overlaps: number
}

function mondayOf(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  const diff = (dt.getDay() + 6) % 7
  dt.setDate(dt.getDate() - diff)
  return dt
}

function keyOf(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function lastWeeks(dreams: Dream[], n: number, now = new Date()): WeekPoint[] {
  const thisMonday = mondayOf(keyOf(now))
  const weeks: WeekPoint[] = []
  for (let i = n - 1; i >= 0; i--) {
    const start = new Date(thisMonday)
    start.setDate(start.getDate() - i * 7)
    weeks.push({
      weekStart: keyOf(start),
      label: start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      aDreams: 0,
      bDreams: 0,
      overlaps: 0,
    })
  }
  const index = new Map(weeks.map((w, i) => [w.weekStart, i]))
  const byWeek = new Map<string, Dream[]>()
  for (const d of dreams) {
    const wk = keyOf(mondayOf(d.date))
    const i = index.get(wk)
    if (i === undefined) continue
    if (d.personId === 'a') weeks[i].aDreams++
    else weeks[i].bDreams++
    byWeek.set(wk, [...(byWeek.get(wk) ?? []), d])
  }
  for (const [wk, ds] of byWeek) {
    const i = index.get(wk)!
    weeks[i].overlaps = detectOverlaps(ds, 7).length
  }
  return weeks
}

/** Symbols both people have ever dreamed, with counts, most-shared first. */
export function sharedSymbolCounts(dreams: Dream[]): [string, number][] {
  const a = new Map<string, number>()
  const b = new Map<string, number>()
  for (const d of dreams) {
    const m = d.personId === 'a' ? a : b
    for (const s of d.symbols) m.set(s, (m.get(s) ?? 0) + 1)
  }
  return [...a.entries()]
    .filter(([s]) => b.has(s))
    .map(([s, c]): [string, number] => [s, c + (b.get(s) ?? 0)])
    .sort((x, y) => y[1] - x[1])
}
