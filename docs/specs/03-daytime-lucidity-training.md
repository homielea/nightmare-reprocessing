# Spec 03 — Daytime lucidity training

**Ticket:** T-008 · **Milestone:** M1 · **Feature 3 of 5**

## User story

> As someone rehearsing a new ending, I want to train myself during the day to notice the cues that show up in my nightmare, so that when I'm in the dream I recognize it and remember to take my one brave move.

This connects the awake IRT work (spec 02) to the in-dream moment: **notice the cue → take your brave move.**

## Flow

1. **Cue linkage:** the lucidity training is tied to *this* nightmare's recurring cues (`LucidityCue`s captured in spec 01), not generic reality checks.
2. **Reality-check prompts:** gentle daytime prompts pair each cue with a reality check — "When you see the hallway, ask: am I dreaming?" — building the habit so it transfers into sleep.
3. **Intention reinforcement:** each session restates the single pre-loaded intention from the rewrite (spec 02), so noticing the cue is linked to the brave move.
4. **Reminders (opt-in):** the user can enable gentle daytime nudges. Non-pressuring, no streaks-as-pressure, easy to turn off.

## Data

Reads `LucidityCue`s and the active `Rewrite.intention` (see `types.ts`). No heavy new writes; may record light training engagement locally.

## Acceptance criteria

- [ ] Reality-check prompts are tied to the specific nightmare's cues (not generic).
- [ ] Each session reinforces the single pre-loaded intention from the rewrite.
- [ ] Framing is "notice the cue → take your brave move," keeping the IRT mechanic central.
- [ ] Reminders are opt-in and non-pressuring; no streak pressure; easy to disable.
- [ ] Crisis affordance visible; copy passes voice rules and banned-words list.
- [ ] `npx tsc --noEmit` clean.

## Notes for later

- Fast-follow: smarter reminder scheduling (opt-in) based on the user's typical dream time.
- Consider suggesting cues via AI (Claude proxy, user-invoked) from captured themes.
