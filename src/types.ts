export type Nightmare = {
  id: string
  createdAt: string
  title: string
  narrative: string
  themes: string[]
  /** Recurring details that reappear across nights — the lucidity cues. */
  cues: string[]
  intensity: Intensity
}

/** 1 unsettling · 2 distressing · 3 frightening · 4 severe · 5 overwhelming */
export type Intensity = 1 | 2 | 3 | 4 | 5

export type Rewrite = {
  id: string
  nightmareId: string
  newEnding: string
  /** The single pre-loaded in-dream move, e.g. "Turn and ask it what it wants." */
  intention: string
  createdAt: string
  updatedAt: string
}

export type Rehearsal = {
  id: string
  rewriteId: string
  completedAt: string
}

export type RealityCheck = {
  id: string
  at: string
  cue: string
}

export type Debrief = {
  id: string
  /** Local date the morning belongs to, YYYY-MM-DD. One per date. */
  date: string
  hadNightmare: boolean
  intensity: Intensity | null
  dreamShifted: boolean | null
  becameLucid: boolean | null
  facedIt: boolean | null
  notes: string
}

export type Store = {
  nightmares: Nightmare[]
  rewrites: Rewrite[]
  rehearsals: Rehearsal[]
  checks: RealityCheck[]
  debriefs: Debrief[]
  /** The nightmare currently being worked on. */
  workingNightmareId: string | null
  onboardingDismissed: boolean
}

export const INTENSITY_LABELS: Record<Intensity, string> = {
  1: 'Unsettling',
  2: 'Distressing',
  3: 'Frightening',
  4: 'Severe',
  5: 'Overwhelming',
}
