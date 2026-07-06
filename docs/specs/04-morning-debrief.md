# Spec 04 — Morning debrief

**Ticket:** T-009 · **Milestone:** M2 · **Feature 4 of 5**

## User story

> As someone working on my nightmares, I want a quick, gentle morning check-in about how the night went, so the app can tell whether the dream is shifting and whether I managed my one brave move.

## Flow

1. **On waking**, an easy check-in (no wrong answers):
   - Did a dream occur? If a tracked nightmare recurred, link it.
   - **Did it shift?** Was it different from the old pattern?
   - **Did you face it?** Did you take your one brave move (the pre-loaded intention)?
   - Did you notice a cue?
   - Intensity (`IntensityScale`, optional).
   - Optional minimal note.
2. **Save** → writes a `MorningDebrief`; if a tracked nightmare recurred, also updates that nightmare's occurrence data (facedIt / noticedCue / intensity).
3. **Tone:** warm and brief. "How did last night go? No wrong answers." Not facing it is fine — no guilt, no failure framing.
4. Data feeds the progress/outcome view (spec 05): frequency, intensity, and face-the-thing rate.

## Data

Writes `MorningDebrief` and may update linked `NightmareOccurrence` (see `types.ts`). `facedIt` and `noticedCue` here are the raw signal behind the outcome metric.

## Acceptance criteria

- [ ] Quick check-in captures: dream occurred? shifted? faced it? noticed cue? intensity? optional note.
- [ ] Writes a `MorningDebrief`; links to the tracked nightmare when relevant and updates occurrence data.
- [ ] Gentle, no-wrong-answers, no-guilt tone; not facing it is never framed as failure.
- [ ] Data flows to the outcome view (frequency, intensity, face rate).
- [ ] Crisis affordance visible; copy passes voice rules and banned-words list.
- [ ] `npx tsc --noEmit` clean.

## Notes for later

- Fast-follow: opt-in gentle morning reminder to debrief.
- Consider a lightweight streak-free "you've checked in N mornings" that stays non-pressuring.
