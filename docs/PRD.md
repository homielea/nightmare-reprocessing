# PRD — Nightmare Reprocessing

## 1. Problem & insight

People with **recurring nightmares and trauma-linked dreams** lose sleep, dread going to bed, and cycle through the same terrors for months or years. Generic lucid-dreaming apps sell "control your dreams for fun" — a novelty with a two-week shelf life and predictable churn. Dream-journal apps record but don't change anything.

**Insight (the wedge):** the painful, recurring version of this problem is a *painkiller* market, not a *toy* market. There is a real, evidence-supported technique — **Image Rehearsal Therapy (IRT)** — that no consumer product has properly built around. If we build the IRT loop honestly and measure the outcome (nightmare frequency and intensity going down), we get **retention and an honest marketing story** at the same time.

**Signature mechanic — rehearse-and-face:** awake, rewrite and rehearse a new ending; daytime, train lucidity cues tied to the nightmare; in-dream, carry **one pre-loaded intention** ("turn and ask it what it wants"); morning, log whether the dream shifted and whether they faced it.

## 2. Target user

**Primary persona — "Recurring-nightmare sufferer, high intent."**
- Has the same (or thematically recurring) nightmare repeatedly; sleep and mood are affected.
- Motivated to fix it, willing to pay, returns nightly.
- May be in therapy or not; may have trauma history. Wants *relief*, not tricks.

**Anti-persona — "Lucid-dreaming hobbyist."**
- Wants dream superpowers and fun (fly, meet celebrities, build dream worlds).
- We deliberately **do not** build for them. Serving them dilutes the wedge, the tone, and the outcome story.

## 3. Non-negotiable principles (safety-first)

1. **Safety before engagement.** Crisis resources are always reachable and are surfaced proactively at high-risk moments. This overrides any growth/engagement consideration.
2. **No clinical claims.** We never claim to diagnose, treat, cure, or manage PTSD or any disorder. We are a **wellness self-help adjunct** to professional care.
3. **Voluntary, paced re-exposure.** The user controls detail and pacing; any flow is stoppable at any time with no penalty or data loss. No forced reliving.
4. **Honest outcomes only.** The progress view reports real trends; it never promises or implies guaranteed results.
5. **Privacy of sensitive content.** Nightmare content is stored locally; never sent to analytics; any AI use goes through the Claude proxy with no client keys.
6. **Serious relief, not a game.** No trauma gamification, no hype, no "superpower" framing. Tone per `DESIGN.md`.
7. **Clinician review of the IRT flow.** The rewrite/rehearsal flow is authored to be clinically respectful and is flagged for clinician sign-off before release.

## 4. MVP scope

| # | Feature | What it does | Spec |
|---|---|---|---|
| 1 | **Nightmare capture + pattern tracking** | Log a nightmare with minimal-detail, paced prompts; tag recurring themes/cues; surface patterns over time. | [`specs/01-nightmare-capture.md`](specs/01-nightmare-capture.md) |
| 2 | **IRT rewrite + rehearsal** | Guided rewrite of a new, safe, empowering ending; a paced rehearsal flow with optional guided audio. The clinical heart of the app. | [`specs/02-irt-rewrite-rehearsal.md`](specs/02-irt-rewrite-rehearsal.md) |
| 3 | **Daytime lucidity training** | Reality-check prompts and cue-training tied to *this* nightmare's recurring signals, to build in-dream awareness. | [`specs/03-daytime-lucidity-training.md`](specs/03-daytime-lucidity-training.md) |
| 4 | **Morning debrief** | Quick morning check-in: did the dream recur/shift? did you notice cues? did you take your one brave move? | [`specs/04-morning-debrief.md`](specs/04-morning-debrief.md) |
| 5 | **Progress / outcome view** | Nightmare frequency and intensity over time; face-the-thing rate; honest trend framing. | [`specs/05-progress-outcome-view.md`](specs/05-progress-outcome-view.md) |

**Cross-cutting (in every screen):** persistent crisis-help affordance; non-clinical, serious tone; stop/pause everywhere.

## 5. Fast-follow (post-MVP, not now)

- Guided audio library expansion (multiple voices, relaxation lead-ins).
- Clinician/therapist companion mode: shareable, consented progress summary as an adjunct to care.
- Reminder scheduling and gentle nightly nudges (opt-in, non-pressuring).
- Richer pattern analysis across themes and triggers.
- Export of a personal, private nightmare→rewrite log.

## 6. Out of scope (explicitly not MVP)

- Any diagnosis, treatment, or clinical-outcome claim.
- Social/sharing/community features around nightmare content.
- Lucid-dreaming "fun" features (fly, dream worlds, dream games).
- Real-time in-sleep monitoring, wearables, or sleep-stage tracking.
- Live human therapy, chat with a clinician, or crisis counseling in-app (we *link out* to crisis resources; we do not provide counseling).
- Cloud sync of raw nightmare content (privacy) — local-first for MVP.

## 7. Success metrics

**North-star outcome metric:** **nightmare frequency and intensity trending down** for active users over time (the honest, marketable result).

Supporting metrics:
- **Face-the-thing rate:** share of nights where the user reports taking their one brave move (in-dream intention).
- **IRT completion:** users who complete a rewrite + at least one rehearsal.
- **Retention:** nightly/weekly return rate past the two-week novelty window that kills competitors.
- **Debrief adherence:** morning debriefs completed.
- **Safety hygiene (must stay healthy):** crisis-resource is reachable in ≤1 tap from anywhere; 0 clinical-claim violations in copy.

## 8. Risks → mitigations

| Risk | Mitigation |
|---|---|
| Trauma / duty-of-care surface | Wellness **adjunct** positioning; **surface crisis resources** proactively and persistently; **never claim to treat PTSD**; **clinician review of the IRT flow**. |
| Re-exposure distresses the user | Voluntary, paced, minimal-detail, always-stoppable flows; gentle framing; no forced reliving. |
| Overclaiming efficacy | Honest, bounded outcome language; no diagnosis/treatment claims; legal/clinical review of copy. |
| Novelty churn (the competitor failure mode) | Retention driven by the IRT loop + real outcome, not dream tricks. |
| Sensitive-data exposure | Local-first storage; no raw content to analytics; AI via Claude proxy, **no keys in client**. |
| Tone drift into "game" | Banned-words list + voice rules in `DESIGN.md`; no trauma gamification. |

## 9. Open questions

- What is the exact, clinician-approved IRT rewrite script/prompt sequence? (Owner: clinical reviewer.)
- Which crisis resources do we surface, and how do we localize them by region?
- How do we phrase the outcome trend so it is motivating but never a promise?
- What is the minimum-detail capture that still lets us track recurrence without re-traumatizing?
- Do we gate any safety-critical feature behind the paywall? (Answer must be: no.)
- What clinician review/sign-off process and cadence gates each IRT-flow release?
