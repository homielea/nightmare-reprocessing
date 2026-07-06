import { AppState } from './index';
import { MorningDebrief, Nightmare, OutcomeSnapshot, Rewrite } from '../types';

// Derived data only — patterns and outcome trends are computed from raw
// state, never stored redundantly.

export function nightmareById(s: AppState, id: string | undefined): Nightmare | null {
  return s.nightmares.find((n) => n.id === id) ?? null;
}

export function rewriteForNightmare(s: AppState, nightmareId: string): Rewrite | null {
  const all = s.rewrites.filter((r) => r.nightmareId === nightmareId);
  return all.length > 0 ? all[all.length - 1] : null;
}

export interface ThemePattern {
  label: string;
  count: number;
}

/** Recurring themes across all nightmares and their occurrence counts. */
export function themePatterns(s: AppState): ThemePattern[] {
  const counts = new Map<string, number>();
  for (const n of s.nightmares) {
    const weight = 1 + n.occurrences.length; // first capture + recurrences
    for (const t of n.themes) counts.set(t, (counts.get(t) ?? 0) + weight);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export interface CuePattern {
  label: string;
  realityCheck: string;
  nightmareTitle: string;
}

export function allCues(s: AppState): CuePattern[] {
  return s.nightmares.flatMap((n) =>
    n.cues.map((c) => ({
      label: c.label,
      realityCheck: c.realityCheck,
      nightmareTitle: n.title,
    }))
  );
}

function startOfWeek(d: Date): Date {
  const copy = new Date(d);
  const day = (copy.getDay() + 6) % 7; // Monday start
  copy.setDate(copy.getDate() - day);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

interface NightSignal {
  date: Date;
  intensity: number | null;
  faced: boolean;
  occurred: boolean;
}

/**
 * Weekly outcome snapshots derived from occurrences + debriefs. Honest and
 * understated: counts and averages only, no scoring, no projections.
 * Returns fresh objects — call from useMemo over stable slices, not from a
 * zustand selector.
 */
export function outcomeSnapshots(s: Pick<AppState, 'nightmares' | 'debriefs'>): OutcomeSnapshot[] {
  const signals: NightSignal[] = [];
  for (const n of s.nightmares) {
    for (const o of n.occurrences) {
      signals.push({
        date: new Date(o.date),
        intensity: o.intensity,
        faced: o.facedIt,
        occurred: true,
      });
    }
  }
  for (const d of s.debriefs) {
    signals.push({
      date: new Date(d.date),
      intensity: d.intensity ?? null,
      faced: d.facedIt,
      occurred: d.didDreamOccur,
    });
  }
  if (signals.length === 0) return [];

  const weeks = new Map<string, NightSignal[]>();
  for (const sig of signals) {
    const key = startOfWeek(sig.date).toISOString();
    const bucket = weeks.get(key);
    if (bucket) bucket.push(sig);
    else weeks.set(key, [sig]);
  }

  return [...weeks.entries()]
    .map(([weekStart, sigs]) => {
      const occurred = sigs.filter((x) => x.occurred);
      const intensities = occurred
        .map((x) => x.intensity)
        .filter((x): x is number => x !== null);
      return {
        weekStart,
        nightmareCount: occurred.length,
        averageIntensity:
          intensities.length > 0
            ? intensities.reduce((a, b) => a + b, 0) / intensities.length
            : 0,
        faceRate: sigs.length > 0 ? sigs.filter((x) => x.faced).length / sigs.length : 0,
      };
    })
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart));
}

export function debriefCount(s: AppState): number {
  return s.debriefs.length;
}
