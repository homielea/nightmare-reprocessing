# Backlog — Nightmare Reprocessing

Work tickets in order. Respect milestone order and dependencies. Every ticket must satisfy the **Definition of Done** and the **HARD RULES** in [`../AGENTS.md`](../AGENTS.md).

---

## Milestone M0 — Foundation & safety scaffolding

Safety and scaffolding come first — nothing user-facing ships without the crisis affordance in place.

### T-001 — Project scaffold
Set up Expo SDK 56 + RN + TS (strict) + expo-router + Zustand + AsyncStorage per `ARCHITECTURE.md`.
**Acceptance criteria**
- [ ] `npx expo start` runs a blank app.
- [ ] `npx tsc --noEmit` passes with zero errors, strict mode on.
- [ ] Folder structure matches `ARCHITECTURE.md`.

### T-002 — Domain types
Author `types.ts` exactly per the data model (nightmares, rewrites, lucidity cues, debriefs, outcome tracking).
**Acceptance criteria**
- [ ] All interfaces from `ARCHITECTURE.md` present and exported.
- [ ] No duplicate/local redefinitions elsewhere.
- [ ] `npx tsc --noEmit` clean.

### T-003 — Zustand store + AsyncStorage persistence
Implement the store and actions from the state contract; hydrate/persist to AsyncStorage.
**Acceptance criteria**
- [ ] Store shape and actions match the contract.
- [ ] State survives app restart.
- [ ] Raw nightmare content is never sent to analytics.

### T-004 — Crisis-resource surfacing (HARD RULE)
Build `CrisisHelpButton`, `/crisis` screen, and `lib/crisis.ts`. Mount the affordance app-wide in the root layout.
**Acceptance criteria**
- [ ] "Get help now" reachable in ≤1 tap from every screen.
- [ ] Works regardless of store hydration, auth, or paywall.
- [ ] Crisis resources are proactively surfaced at onboarding and capture.
- [ ] Never behind a paywall.

### T-005 — Design system primitives
Implement shared components from `DESIGN.md` (`ScreenScaffold`, `PrimaryButton`, `QuietButton`, `StopControl`, `IntensityScale`, `GentleCard`, `SupportNote`).
**Acceptance criteria**
- [ ] Components match the visual system and voice rules.
- [ ] No banned words in any placeholder copy.
- [ ] Dark-first, reduced-motion respected.

---

## Milestone M1 — The IRT core (rehearse-and-face)

The clinical heart of the app. IRT files carry `// CLINICIAN-REVIEW`.

### T-006 — Nightmare capture + pattern tracking
Implements [`specs/01-nightmare-capture.md`](specs/01-nightmare-capture.md).
**Acceptance criteria**
- [ ] Minimal-detail, paced capture with theme/cue tagging.
- [ ] `StopControl` available throughout; stopping loses no data.
- [ ] Recurrences log against an existing nightmare; recurring patterns surface.
- [ ] Crisis affordance visible.

### T-007 — IRT rewrite + rehearsal (CLINICIAN-REVIEW)
Implements [`specs/02-irt-rewrite-rehearsal.md`](specs/02-irt-rewrite-rehearsal.md). The signature mechanic.
**Acceptance criteria**
- [ ] Guided rewrite of a new, safer ending + a single pre-loaded intention.
- [ ] Paced rehearsal flow with optional guided audio (`AudioPlayer`).
- [ ] Voluntary, stoppable; `stoppedEarly` recorded without penalty framing.
- [ ] Files carry `// CLINICIAN-REVIEW`; PR flags clinician sign-off.
- [ ] No overclaiming copy; adjunct framing present.

### T-008 — Daytime lucidity training
Implements [`specs/03-daytime-lucidity-training.md`](specs/03-daytime-lucidity-training.md).
**Acceptance criteria**
- [ ] Reality-check prompts tied to the specific nightmare's cues.
- [ ] Cue training reinforces "notice the cue → take your brave move."
- [ ] Non-pressuring reminders (opt-in), no streak pressure.

---

## Milestone M2 — Feedback loop & outcome

### T-009 — Morning debrief
Implements [`specs/04-morning-debrief.md`](specs/04-morning-debrief.md).
**Acceptance criteria**
- [ ] Quick check-in: dream occurred? shifted? faced it? noticed cue? intensity?
- [ ] Writes a `MorningDebrief`; links to the tracked nightmare when relevant.
- [ ] Gentle, no-wrong-answers tone.

### T-010 — Progress / outcome view
Implements [`specs/05-progress-outcome-view.md`](specs/05-progress-outcome-view.md).
**Acceptance criteria**
- [ ] Nightmare frequency and intensity trends over time via `TrendChart`.
- [ ] Shows face-the-thing rate.
- [ ] Honest framing; no promises or guaranteed-result language.
- [ ] Derived from raw state via selectors (no redundant stored aggregates).

---

## Milestone M3 — Hardening

### T-011 — Copy & safety review pass
Audit all copy against voice rules, banned words, adjunct framing, and crisis surfacing.
**Acceptance criteria**
- [ ] Zero banned words shipped.
- [ ] Adjunct + "not a substitute" framing wherever clinical support might be expected.
- [ ] IRT flow bundled for clinician review before release.

### T-012 — Privacy & AI-proxy check
Verify no keys in client, AI only via Claude proxy, no raw content to analytics.
**Acceptance criteria**
- [ ] No secrets in the bundle.
- [ ] All model calls go through the proxy.
- [ ] Sensitive content stays local.

---

## Definition of Done (every ticket)

- [ ] Meets every acceptance-criteria item on the ticket.
- [ ] Honors all HARD RULES in `AGENTS.md` (crisis surfacing, no PTSD-treatment claims, wellness-adjunct positioning, voluntary/stoppable flows, privacy, serious tone).
- [ ] Copy passes voice rules and the banned-words list in `DESIGN.md`.
- [ ] IRT-flow work carries `// CLINICIAN-REVIEW` and is flagged in the PR for clinician sign-off.
- [ ] `npx tsc --noEmit` passes with zero errors (strict TS).
- [ ] Flow verified running in Expo.
- [ ] PR lists ticket ID, acceptance criteria met, and any clinician-review callout.
