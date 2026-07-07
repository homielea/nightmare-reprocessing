import type { Debrief } from '../types'

export type WeekPoint = {
  /** Monday of the week, YYYY-MM-DD */
  weekStart: string
  label: string
  nightmares: number
  nightsLogged: number
  avgIntensity: number | null
}

function mondayOf(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  const day = dt.getDay()
  const diff = (day + 6) % 7 // days since Monday
  dt.setDate(dt.getDate() - diff)
  return dt
}

function keyOf(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function shortLabel(d: Date): string {
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

/** Aggregate debriefs into the last `n` calendar weeks, oldest first. */
export function lastWeeks(debriefs: Debrief[], n: number, now = new Date()): WeekPoint[] {
  const thisMonday = mondayOf(keyOf(now))
  const weeks: WeekPoint[] = []
  for (let i = n - 1; i >= 0; i--) {
    const start = new Date(thisMonday)
    start.setDate(start.getDate() - i * 7)
    weeks.push({
      weekStart: keyOf(start),
      label: shortLabel(start),
      nightmares: 0,
      nightsLogged: 0,
      avgIntensity: null,
    })
  }
  const index = new Map(weeks.map((w, i) => [w.weekStart, i]))
  const sums = weeks.map(() => ({ intensity: 0, count: 0 }))
  for (const d of debriefs) {
    const wk = keyOf(mondayOf(d.date))
    const i = index.get(wk)
    if (i === undefined) continue
    weeks[i].nightsLogged++
    if (d.hadNightmare) {
      weeks[i].nightmares++
      if (d.intensity != null) {
        sums[i].intensity += d.intensity
        sums[i].count++
      }
    }
  }
  for (let i = 0; i < weeks.length; i++) {
    if (sums[i].count > 0) weeks[i].avgIntensity = sums[i].intensity / sums[i].count
  }
  return weeks
}
