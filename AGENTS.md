# AGENTS.md — Build-Agent Instructions

You are building **Nightmare Reprocessing**, a careful wellness self-help app for people with recurring nightmares, built on Image Rehearsal Therapy (IRT). This document governs how you work. Read it fully before writing any code.

## Read these first (in order)

1. [`README.md`](README.md) — what we are building and why.
2. [`docs/PRD.md`](docs/PRD.md) — product requirements, principles, scope, success metrics.
3. [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — stack, folder structure, data model, state contract, TS conventions.
4. [`docs/DESIGN.md`](docs/DESIGN.md) — visual system, components, voice & copy rules, banned words.
5. [`docs/BACKLOG.md`](docs/BACKLOG.md) — the ordered ticket list you work through.
6. [`docs/specs/`](docs/specs/) — the spec for the feature your current ticket belongs to.

Never start a ticket without reading its linked spec in `docs/specs/`.

---

## HARD RULES (non-negotiable — this app touches trauma)

These are safety guardrails, not preferences. A ticket is **not done** if it violates any of them.

1. **Crisis-resource surfacing is mandatory.** A persistent, always-reachable way to get crisis help must exist app-wide (e.g. a "Get help now" affordance in the header/settings), and crisis resources must be surfaced proactively at high-risk moments (onboarding, nightmare capture, any distress signal). Never bury it behind a paywall or multiple taps.
2. **Never claim to treat, cure, or manage PTSD or any clinical disorder.** No diagnostic language. No "treatment," "therapy for," "clinically proven to cure," etc. We are a **wellness self-help adjunct**, not a medical device and not a therapist.
3. **Position as a wellness adjunct to care — always.** Copy must reinforce that the app complements, never replaces, professional care. Include "not a substitute for professional help" framing where a user could reasonably expect clinical support.
4. **The IRT rewrite/rehearsal flow must be marked for clinician review.** Any screen or copy in the rewrite/rehearsal (IRT) flow carries a `// CLINICIAN-REVIEW` code comment and is listed in the PR description as needing clinician sign-off before release. Do not soften, invent, or "improve" the IRT method beyond what the specs describe — flag questions instead.
5. **Re-exposure is voluntary, paced, and stoppable.** The user can pause or exit any rewrite/rehearsal/capture flow at any moment with no penalty and no data loss. Never force a user to relive detail. Default to gentle, minimal-detail prompting.
6. **No overclaiming in the outcome view.** Report trends honestly (frequency/intensity over time). Never imply guaranteed results or medical outcomes.
7. **Privacy by default.** Nightmare content is deeply sensitive. Persist locally (AsyncStorage) per the architecture. **No API keys in the client**; any AI call goes through the **Anthropic Claude proxy**. Never log raw nightmare content to analytics.
8. **Tone is serious relief, not a game.** No gamified streaks-as-pressure, no playful "dream superpower" framing, no achievement confetti on trauma content. Respect the banned-words list in [`docs/DESIGN.md`](docs/DESIGN.md).

If a ticket appears to conflict with any hard rule, **stop and flag it in the PR** rather than shipping.

---

## Workflow per ticket

1. **Pick** the next open ticket from [`docs/BACKLOG.md`](docs/BACKLOG.md) in order (respect milestone order and dependencies).
2. **Read** the ticket's linked spec in `docs/specs/` and re-check the HARD RULES above.
3. **Branch** off the default branch: `git checkout -b T-XXX-short-slug`. Never commit to the default branch directly.
4. **Implement** against the spec only. Match the folder structure and data model in `docs/ARCHITECTURE.md`. Reuse existing components (`docs/DESIGN.md`) before adding new ones.
5. **Copy** must obey the voice rules and banned-words list. IRT-flow files get a `// CLINICIAN-REVIEW` comment.
6. **Typecheck:** `npx tsc --noEmit` must pass with **zero** errors (strict TS).
7. **Verify** the flow runs in Expo and meets every item on the ticket's acceptance-criteria checklist.
8. **Definition of Done:** satisfy the DoD in [`docs/BACKLOG.md`](docs/BACKLOG.md). Every acceptance-criteria item checked; hard rules honored; typecheck clean.
9. **PR:** open a PR that lists the ticket ID, the acceptance criteria met, and — if the IRT flow was touched — a **"needs clinician review"** callout.

## Run commands

```bash
npm install            # install deps
npx expo start         # run the dev server
npx tsc --noEmit       # typecheck — must be zero errors before a PR
```

## Conventions (summary — full detail in ARCHITECTURE.md)

- **Strict TypeScript.** No `any` without written justification. `npx tsc --noEmit` is the gate.
- Types live in `types.ts` (see architecture). State via **Zustand**; persistence via **AsyncStorage**.
- Navigation via **expo-router**. No hard-coded secrets; AI via the **Claude proxy** only.
- Keep the **rehearse-and-face IRT mechanic central** in every design decision.
