# Spec 05 — Progress / outcome view

**Ticket:** T-010 · **Milestone:** M2 · **Feature 5 of 5**

## User story

> As someone doing the work, I want to see honestly whether my nightmares are getting less frequent and less intense over time, so I know it's helping — without being promised a miracle.

This is the **outcome metric** that makes the product retainable and honestly marketable: nightmare frequency and intensity trending down.

## Flow

1. **Trends over time** via `TrendChart`:
   - **Frequency:** how often nightmares are occurring (per week).
   - **Intensity:** average intensity trend.
   - **Face-the-thing rate:** share of nights the user took their one brave move.
2. **Honest framing:** understated, encouraging, never triumphant. "Here's how your nights have been trending. Small changes count." No promises, no guaranteed-results language, no celebration bursts on trauma content.
3. **Derived, not stored redundantly:** the view computes weekly `OutcomeSnapshot[]` from raw state (occurrences + debriefs) via `store/selectors.ts`.
4. **Adjunct reminder:** a `SupportNote` reiterates this complements, not replaces, professional care; crisis affordance visible.

## Data

Reads `Nightmare.occurrences` and `MorningDebrief` records; computes `OutcomeSnapshot[]` (weekStart, nightmareCount, averageIntensity, faceRate) in selectors (see `types.ts`).

## Acceptance criteria

- [ ] Shows nightmare frequency and intensity trends over time.
- [ ] Shows the face-the-thing rate.
- [ ] Trends derived from raw state via selectors; no redundant stored aggregates.
- [ ] Framing is honest and understated; no promises, no "cure/eliminate" language, no celebratory styling on trauma content.
- [ ] `SupportNote` (adjunct framing) and crisis affordance present.
- [ ] Copy passes voice rules and banned-words list.
- [ ] `npx tsc --noEmit` clean.

## Notes for later

- Fast-follow: consented, shareable progress summary for a clinician (adjunct-to-care partnership).
- Consider gentle context for natural week-to-week variation so a bad week doesn't read as failure.
