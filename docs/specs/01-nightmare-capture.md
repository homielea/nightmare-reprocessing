# Spec 01 — Nightmare capture + pattern tracking

**Ticket:** T-006 · **Milestone:** M1 · **Feature 1 of 5**

## User story

> As someone with a recurring nightmare, I want to log it in a calm, low-pressure way and see the patterns that keep coming back, so I have something concrete to work on — without being forced to relive every detail.

## Flow

1. From home, the user chooses "Log a nightmare" (or "This one came back" for an existing tracked nightmare).
2. **Gentle intro:** a `SupportNote` reminds them they set the pace and can stop any time; crisis affordance visible.
3. **Minimal-detail prompts (paced):**
   - A short title/label they choose.
   - Optional, minimal summary — "only as much as feels okay."
   - Theme tags (e.g. chased, falling, trapped) via `ThemeTag`.
   - Recurring cues (e.g. "the hallway," "a phone that won't dial") via `CueTag` — these feed lucidity training.
   - Intensity via `IntensityScale` (1–5).
4. **Recurrence path:** if this is an existing nightmare recurring, log a `NightmareOccurrence` (date, intensity, later linked to whether they faced it / noticed a cue).
5. **Save** → returns to home; if no rewrite exists yet, gently offer the IRT rewrite (spec 02) — offered, never forced.
6. **Patterns:** over time, surface recurring themes/cues ("this dream has come back 4 times; the hallway shows up most").

`StopControl` is present the entire flow; stopping saves what exists and never frames it as failure.

## Data

Writes `Nightmare` and `NightmareOccurrence` (see `types.ts`). Cues captured here are `LucidityCue`s reused by spec 03.

## Acceptance criteria

- [ ] Capture is minimal-detail and paced; nothing forces the user to describe trauma in detail.
- [ ] Title, optional summary, theme tags, cue tags, and intensity all captured.
- [ ] Recurrence of an existing nightmare logs a `NightmareOccurrence`.
- [ ] Recurring themes/cues surface back to the user over time.
- [ ] `StopControl` available throughout; stopping loses no data and carries no penalty framing.
- [ ] Crisis affordance visible; `SupportNote` present.
- [ ] Copy passes voice rules and banned-words list; no minimizing language.
- [ ] Raw content stored locally only; never sent to analytics.
- [ ] `npx tsc --noEmit` clean.

## Notes for later

- Fast-follow: richer pattern analysis across triggers and time-of-night.
- Consider optional AI (via Claude proxy) to suggest theme/cue tags from the summary — user-invoked only.
- Consider a private export of the nightmare log (post-MVP).
