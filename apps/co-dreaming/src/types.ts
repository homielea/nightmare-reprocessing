export type PersonId = 'a' | 'b'

export type Mood = 'lovely' | 'calm' | 'strange' | 'charged' | 'unsettling'

export const MOODS: Mood[] = ['lovely', 'calm', 'strange', 'charged', 'unsettling']

export type Dream = {
  id: string
  personId: PersonId
  /** Night the dream belongs to, YYYY-MM-DD (the morning you woke from it). */
  date: string
  createdAt: string
  text: string
  /** Detected + hand-added symbols, lowercase. */
  symbols: string[]
  moods: Mood[]
}

export type Store = {
  names: { a: string; b: string | null }
  dreams: Dream[]
  onboardingDismissed: boolean
}
