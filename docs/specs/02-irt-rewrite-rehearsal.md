# Spec 02 — IRT rewrite + rehearsal (the signature mechanic)

**Ticket:** T-007 · **Milestone:** M1 · **Feature 2 of 5**

> **CLINICIAN-REVIEW:** This is the Image Rehearsal Therapy flow — the clinical heart of the product. Every screen and every string here carries `// CLINICIAN-REVIEW` and must be flagged in the PR for clinician sign-off before release. Do not invent or "improve" the IRT method beyond this spec — raise questions instead.

## User story

> As someone with a recurring nightmare, I want to rewrite its ending into something where I'm safe, and rehearse that new version while awake, so that when the dream comes I carry one brave move — turn and face the thing — instead of just running.

This is the **rehearse-and-face** mechanic. It must stay central and clinically respectful.

## Flow

1. **Choose the nightmare** to work on (from captured nightmares, spec 01).
2. **Rewrite (awake):**
   - Gentle framing: "Let's write a new ending — one where you're safe. This is yours to shape."
   - The user drafts a `newEnding` — a changed, non-threatening, more empowering conclusion (IRT-style: the dream doesn't have to end the way it always does).
   - The user sets a **single pre-loaded intention** — one brave move to carry into the dream (e.g. "turn and ask it what it wants"). Exactly one, kept simple and memorable.
   - Optional AI assist (via Claude proxy, user-invoked) can help phrase — output is `// CLINICIAN-REVIEW`.
3. **Rehearse (awake):**
   - A slow, paced walkthrough of the new ending. "We'll picture the new ending together, slowly. Pause whenever you need to."
   - **Optional guided audio** via `AudioPlayer` (play/pause/stop) for the rehearsal.
   - The intention is restated at the end so it's primed for sleep.
   - Records a `Rehearsal` (completed / usedGuidedAudio / stoppedEarly).
4. **Repeat:** rehearsal is meant to be done multiple times over days. The app gently supports repetition without streak pressure.

**Safety (HARD RULES):** the whole flow is voluntary, paced, and stoppable via `StopControl` at any moment; `stoppedEarly` is recorded neutrally — pacing out is fine, never a failure. `SupportNote` and the crisis affordance are present. No claim to treat PTSD; adjunct framing throughout. No forced reliving of the frightening version — the focus is the *new* ending.

## Data

Writes `Rewrite` (with `newEnding` + `intention`) and `Rehearsal` records (see `types.ts`). Links to a `Nightmare` from spec 01. The intention flows into spec 03 (lucidity) and spec 04 (debrief: "did you take it?").

## Acceptance criteria

- [ ] User rewrites a new, safer/empowering ending for a chosen nightmare.
- [ ] User sets exactly one pre-loaded in-dream intention.
- [ ] Paced rehearsal flow present, with optional guided audio playback.
- [ ] Rehearsal can be repeated; each session records a `Rehearsal`.
- [ ] Flow is voluntary and stoppable everywhere; `stoppedEarly` recorded without penalty framing.
- [ ] No forced re-exposure to the frightening version; focus stays on the new ending.
- [ ] All files carry `// CLINICIAN-REVIEW`; PR flags clinician sign-off.
- [ ] No treatment/cure claims; adjunct framing + `SupportNote` present; crisis affordance visible.
- [ ] Any AI assist routes through the Claude proxy; no keys in client; no raw content to analytics.
- [ ] Copy passes voice rules and banned-words list.
- [ ] `npx tsc --noEmit` clean.

## Notes for later

- Fast-follow: expanded guided-audio library (voices, relaxation lead-ins).
- Clinician-approved rewrite prompt sequence to replace placeholder scripting (open question in PRD).
- Consider spaced rehearsal reminders (opt-in, non-pressuring).
