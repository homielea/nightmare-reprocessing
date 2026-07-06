// types.ts — shared domain types (strict). Do not scatter duplicates.

export type ISODate = string; // ISO-8601 timestamp

/** A captured recurring nightmare (feature 1). Minimal-detail by design. */
export interface Nightmare {
  id: string;
  createdAt: ISODate;
  title: string; // short, user-chosen label
  summary?: string; // optional, minimal-detail description
  themes: string[]; // recurring theme tags (e.g. "chased", "falling")
  cues: LucidityCue[]; // signals that recur across occurrences
  intensity: IntensityRating; // how distressing (1–5)
  occurrences: NightmareOccurrence[]; // logged recurrences over time
}

/** A single recorded instance of a nightmare recurring. */
export interface NightmareOccurrence {
  id: string;
  nightmareId: string;
  date: ISODate;
  intensity: IntensityRating;
  facedIt: boolean; // did they take the pre-loaded intention?
  noticedCue: boolean; // did they notice a lucidity cue?
}

export type IntensityRating = 1 | 2 | 3 | 4 | 5;

/** IRT rewrite of a nightmare's ending (feature 2). CLINICIAN-REVIEW. */
export interface Rewrite {
  id: string;
  nightmareId: string;
  createdAt: ISODate;
  newEnding: string; // user's rewritten, safer/empowering ending
  intention: string; // the single pre-loaded in-dream move
  rehearsals: Rehearsal[]; // rehearsal sessions of this rewrite
}

/** A rehearsal session of a rewrite (feature 2). */
export interface Rehearsal {
  id: string;
  rewriteId: string;
  date: ISODate;
  completed: boolean;
  usedGuidedAudio: boolean;
  stoppedEarly: boolean; // user paced out — this is fine, not a failure
}

/** A lucidity/reality-check cue tied to a nightmare (feature 3). */
export interface LucidityCue {
  id: string;
  nightmareId: string;
  label: string; // the recurring signal (e.g. "the hallway")
  realityCheck: string; // the check to run when noticing it
}

/** Morning debrief entry (feature 4). */
export interface MorningDebrief {
  id: string;
  date: ISODate;
  nightmareId?: string; // if a tracked nightmare recurred
  didDreamOccur: boolean;
  didShift: boolean; // did the dream change vs. the old pattern?
  facedIt: boolean; // took the one brave move?
  noticedCue: boolean;
  intensity?: IntensityRating;
  note?: string; // optional, minimal
}

/** Aggregated outcome tracking for the progress view (feature 5). */
export interface OutcomeSnapshot {
  weekStart: ISODate;
  nightmareCount: number; // frequency
  averageIntensity: number; // intensity trend
  faceRate: number; // 0–1 share of nights they faced it
}
