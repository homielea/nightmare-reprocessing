import type { Dream, Mood } from '../types'
import { GENERIC_PROMPT, PROMPTS } from './symbols'

export type Overlap = {
  symbol: string
  a: Dream
  b: Dream
  gapDays: number
  kind: 'same night' | 'nights apart' | 'same week'
  prompt: string
}

export type MoodEcho = {
  mood: Mood
  a: Dream
  b: Dream
  gapDays: number
}

function dayNumber(date: string): number {
  const [y, m, d] = date.split('-').map(Number)
  return Date.UTC(y, m - 1, d) / 86400000
}

function kindOf(gap: number): Overlap['kind'] {
  if (gap === 0) return 'same night'
  if (gap <= 2) return 'nights apart'
  return 'same week'
}

/**
 * Find the eerie stuff: the same symbol in both people's dreams within
 * `windowDays`. One overlap per symbol — the closest pairing wins, ties
 * broken by recency.
 */
export function detectOverlaps(dreams: Dream[], windowDays = 7): Overlap[] {
  const as = dreams.filter((d) => d.personId === 'a')
  const bs = dreams.filter((d) => d.personId === 'b')
  const bySymbol = new Map<string, Overlap>()

  for (const a of as) {
    for (const b of bs) {
      const gap = Math.abs(dayNumber(a.date) - dayNumber(b.date))
      if (gap > windowDays) continue
      for (const symbol of a.symbols) {
        if (!b.symbols.includes(symbol)) continue
        const candidate: Overlap = {
          symbol,
          a,
          b,
          gapDays: gap,
          kind: kindOf(gap),
          prompt: PROMPTS[symbol] ?? GENERIC_PROMPT,
        }
        const current = bySymbol.get(symbol)
        if (
          !current ||
          gap < current.gapDays ||
          (gap === current.gapDays && latest(candidate) > latest(current))
        ) {
          bySymbol.set(symbol, candidate)
        }
      }
    }
  }

  return [...bySymbol.values()].sort(
    (x, y) => x.gapDays - y.gapDays || latest(y) - latest(x),
  )
}

function latest(o: Overlap): number {
  return Math.max(dayNumber(o.a.date), dayNumber(o.b.date))
}

/** Same mood on the same or adjacent night — subtler than a shared symbol. */
export function detectMoodEchoes(dreams: Dream[], windowDays = 1): MoodEcho[] {
  const as = dreams.filter((d) => d.personId === 'a')
  const bs = dreams.filter((d) => d.personId === 'b')
  const byMood = new Map<Mood, MoodEcho>()
  for (const a of as) {
    for (const b of bs) {
      const gap = Math.abs(dayNumber(a.date) - dayNumber(b.date))
      if (gap > windowDays) continue
      for (const mood of a.moods) {
        if (!b.moods.includes(mood)) continue
        const current = byMood.get(mood)
        if (!current || gap < current.gapDays) byMood.set(mood, { mood, a, b, gapDays: gap })
      }
    }
  }
  return [...byMood.values()].sort((x, y) => x.gapDays - y.gapDays)
}

/** First ~20 words of a dream, for overlap cards. */
export function excerpt(d: Dream, words = 20): string {
  const ws = d.text.trim().split(/\s+/)
  return ws.slice(0, words).join(' ') + (ws.length > words ? '…' : '')
}
