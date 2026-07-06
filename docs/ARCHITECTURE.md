# Architecture — Nightmare Reprocessing

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| Runtime / framework | **Expo SDK 56** + **React Native** | Default. Do not deviate without a written reason. |
| Language | **TypeScript (strict)** | `npx tsc --noEmit` is the gate; no `any` without justification. |
| Navigation | **expo-router** | File-based routing under `app/`. |
| State | **Zustand** | Single source of truth; see state contract below. |
| Persistence | **AsyncStorage** | Local-first. Sensitive nightmare content stays on device. |
| Audio | **Expo audio (expo-av / expo-audio)** | Optional guided-rehearsal playback for the IRT flow only. |
| AI / backend | **Anthropic Claude proxy** | ALL AI or backend calls route through the proxy. **No API keys in the client.** Never send raw nightmare content to analytics. |

**Hard constraints**
- No secrets/keys in the client bundle. Any model call goes to the Claude proxy endpoint.
- Local-first for MVP: no cloud sync of raw nightmare content.
- Strict TS everywhere; the build gate is a clean `npx tsc --noEmit`.

## 2. Folder structure

```
nightmare-reprocessing/
  app/                         # expo-router routes
    _layout.tsx                # root layout; mounts persistent crisis-help affordance
    index.tsx                  # home / today
    capture/
      index.tsx                # nightmare capture (feature 1)
    irt/
      rewrite.tsx              # IRT rewrite (feature 2)  // CLINICIAN-REVIEW
      rehearse.tsx             # IRT rehearsal + audio (feature 2)  // CLINICIAN-REVIEW
    lucidity/
      index.tsx                # daytime lucidity training (feature 3)
    debrief/
      index.tsx                # morning debrief (feature 4)
    progress/
      index.tsx                # progress / outcome view (feature 5)
    crisis.tsx                 # crisis resources screen (always reachable)
  components/                  # shared UI (see DESIGN.md)
    CrisisHelpButton.tsx       # persistent "Get help now" affordance
    ...
  store/
    index.ts                   # Zustand store + AsyncStorage persistence
    selectors.ts               # derived data (patterns, outcome trends)
  lib/
    ai.ts                      # Claude-proxy client (no keys)
    audio.ts                   # guided-rehearsal playback helpers
    crisis.ts                  # crisis-resource data/config
  types.ts                     # ALL shared domain types (below)
  docs/                        # this documentation package
```

## 3. TypeScript data model (`types.ts`)

The domain model covers: nightmares, rewrites, lucidity cues, morning debriefs, and outcome tracking.

```ts
// types.ts — shared domain types (strict). Do not scatter duplicates.

export type ISODate = string; // ISO-8601 timestamp

/** A captured recurring nightmare (feature 1). Minimal-detail by design. */
export interface Nightmare {
  id: string;
  createdAt: ISODate;
  title: string;                 // short, user-chosen label
  summary?: string;              // optional, minimal-detail description
  themes: string[];              // recurring theme tags (e.g. "chased", "falling")
  cues: LucidityCue[];           // signals that recur across occurrences
  intensity: IntensityRating;    // how distressing (1–5)
  occurrences: NightmareOccurrence[]; // logged recurrences over time
}

/** A single recorded instance of a nightmare recurring. */
export interface NightmareOccurrence {
  id: string;
  nightmareId: string;
  date: ISODate;
  intensity: IntensityRating;
  facedIt: boolean;              // did they take the pre-loaded intention?
  noticedCue: boolean;           // did they notice a lucidity cue?
}

export type IntensityRating = 1 | 2 | 3 | 4 | 5;

/** IRT rewrite of a nightmare's ending (feature 2). CLINICIAN-REVIEW. */
export interface Rewrite {
  id: string;
  nightmareId: string;
  createdAt: ISODate;
  newEnding: string;             // user's rewritten, safer/empowering ending
  intention: string;             // the single pre-loaded in-dream move
  rehearsals: Rehearsal[];       // rehearsal sessions of this rewrite
}

/** A rehearsal session of a rewrite (feature 2). */
export interface Rehearsal {
  id: string;
  rewriteId: string;
  date: ISODate;
  completed: boolean;
  usedGuidedAudio: boolean;
  stoppedEarly: boolean;         // user paced out — this is fine, not a failure
}

/** A lucidity/reality-check cue tied to a nightmare (feature 3). */
export interface LucidityCue {
  id: string;
  nightmareId: string;
  label: string;                 // the recurring signal (e.g. "the hallway")
  realityCheck: string;          // the check to run when noticing it
}

/** Morning debrief entry (feature 4). */
export interface MorningDebrief {
  id: string;
  date: ISODate;
  nightmareId?: string;          // if a tracked nightmare recurred
  didDreamOccur: boolean;
  didShift: boolean;             // did the dream change vs. the old pattern?
  facedIt: boolean;              // took the one brave move?
  noticedCue: boolean;
  intensity?: IntensityRating;
  note?: string;                 // optional, minimal
}

/** Aggregated outcome tracking for the progress view (feature 5). */
export interface OutcomeSnapshot {
  weekStart: ISODate;
  nightmareCount: number;        // frequency
  averageIntensity: number;      // intensity trend
  faceRate: number;              // 0–1 share of nights they faced it
}
```

Keep every domain type in `types.ts`. Screens and the store import from here; do not redefine shapes locally.

## 4. State contract (Zustand + AsyncStorage)

Single store, persisted to AsyncStorage. Shape mirrors the data model.

```ts
interface AppState {
  nightmares: Nightmare[];
  rewrites: Rewrite[];
  debriefs: MorningDebrief[];

  // actions
  addNightmare(input: Omit<Nightmare, 'id' | 'createdAt' | 'occurrences'>): void;
  logOccurrence(nightmareId: string, o: Omit<NightmareOccurrence, 'id' | 'nightmareId'>): void;
  addRewrite(input: Omit<Rewrite, 'id' | 'createdAt' | 'rehearsals'>): void;
  logRehearsal(rewriteId: string, r: Omit<Rehearsal, 'id' | 'rewriteId'>): void;
  addDebrief(input: Omit<MorningDebrief, 'id'>): void;
}
```

- **Persistence:** the store hydrates from AsyncStorage on launch and writes on change. Nightmare content never leaves the device except through the Claude proxy when the user explicitly invokes AI assistance.
- **Derived data** (recurring patterns, weekly `OutcomeSnapshot[]`) lives in `store/selectors.ts`, computed from raw state — not stored redundantly.
- **Crisis affordance is not state-gated:** `CrisisHelpButton` and `/crisis` must work regardless of store hydration, auth, or paywall status.

## 5. AI usage (`lib/ai.ts`)

- The only path to a model is the **Claude proxy**. No API keys, tokens, or model URLs with secrets in the client.
- Suggested AI touchpoints (all optional, all user-invoked): help phrasing an IRT rewrite, suggesting reality-check cues from captured themes. Every AI-assisted IRT string is `// CLINICIAN-REVIEW`.
- Never transmit raw nightmare content to analytics or third parties. Proxy calls carry only what the user chose to send.

## 6. Agent conventions

- **Strict TypeScript.** Enable strict mode; no `any` without a written justification comment. The gate is `npx tsc --noEmit` with **zero errors** before any PR.
- **Types centralized** in `types.ts`. Import, don't duplicate.
- **Routing** via expo-router file conventions under `app/`.
- **State** only via the Zustand store; no ad-hoc global mutable state.
- **IRT files carry `// CLINICIAN-REVIEW`** and are called out in the PR as needing clinician sign-off.
- **Reuse components** from `components/` (see `DESIGN.md`) before adding new ones.
- **Copy** obeys the voice rules and banned-words list in `DESIGN.md`.
- **Run:** `npm install` → `npx expo start`; gate with `npx tsc --noEmit`.
