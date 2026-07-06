# Nightmare Reprocessing

**One-liner:** A lucid-dreaming app that ignores "fly over a city for fun" and instead trains people with recurring nightmares to turn, inside the dream, and face the thing — a painkiller, not a toy.

---

## The insight (the wedge)

"Controlling dreams for fun" is a party trick with a two-week shelf life — which is exactly why generic lucid-dreaming apps churn. But **recurring nightmares and trauma-linked dreams are a painful, repeating problem people will pay to fix indefinitely.** There is a real, evidence-supported clinical technique here — **Image Rehearsal Therapy (IRT)** — that no consumer product has properly built around.

We turn a churny novelty toy into a **retained painkiller with a clinical spine** and a **measurable outcome** (nightmare frequency and intensity going down) that we can market honestly.

## Positioning

- **Not** a lucid-dreaming hobbyist toy. **Not** a generic dream journal. **Not** a therapy replacement.
- A **serious, careful wellness self-help tool** — an *adjunct* to care — built on the IRT mechanic: rewrite the ending awake, rehearse it, train lucidity cues tied to the nightmare, and carry **one pre-loaded intention** into sleep.
- Tone: relief, not a game. Non-clinical but serious. Calm, plain, and safe.

## Target user

People with **recurring nightmares or trauma-linked dreams** that are wrecking their sleep. High intent, high pain, and poorly served by "dream journal" apps. They are motivated, returning, and outcome-driven.

**Anti-persona:** the lucid-dreaming hobbyist chasing dream superpowers and fun. We deliberately do not serve them — chasing them dilutes the wedge and the tone.

## Signature mechanic — Rehearse-and-face

1. **Awake:** the user rewrites the nightmare's ending and *rehearses* it (IRT-style).
2. **Daytime:** the app trains lucidity/reality-check cues tied to that specific nightmare's recurring signals.
3. **In-dream:** a single pre-loaded intention ("turn and ask it what it wants") gives them **one brave move**.
4. **Morning:** the app logs whether the dream shifted and whether they took the move.

The IRT "rehearse-and-face" loop is the heart of the product. Everything else supports it.

## MVP (5 features)

1. **Nightmare capture + pattern tracking** — log a nightmare, surface recurring themes/cues.
2. **IRT rewrite + rehearsal** — guided rewrite of a new, non-threatening ending and a rehearsal flow (optionally audio-guided).
3. **Daytime lucidity training** — reality-check prompts tied to the nightmare's cues.
4. **Morning debrief** — did the dream shift? did you face it?
5. **Progress / outcome view** — nightmare frequency and intensity over time.

## Monetization

- **Subscription** (core). Serious pain, high retention, honest outcome story.
- **Fast-follow / later:** clinical / therapist-adjacent partnerships positioning the app as an **adjunct to PTSD care** (never a replacement).

## Go-to-market

- Lead with the honest outcome ("fewer, less intense nightmares"), not "control your dreams."
- Communities and search around **recurring nightmares, night terrors, trauma sleep** — high-intent, underserved.
- Content: what IRT is, why it works, and why this is not a toy. Careful, non-hype messaging that reinforces the serious-relief tone.
- Partnership channel with clinicians who want an at-home IRT companion for clients.

## Risks (top-line)

| Risk | Mitigation |
|---|---|
| Trauma / duty-of-care surface | Position as wellness/self-help **adjunct**; **surface crisis resources**; never claim to treat PTSD; clinician review of the IRT flow. |
| Overclaiming clinical efficacy | Honest, bounded outcome language; no diagnosis, no treatment claims. |
| Retention past the novelty window | Outcome metric + IRT loop are the retention engine, not dream "tricks." |
| Distressing content re-exposure | Rewrite/rehearsal is voluntary, paced, and stoppable; gentle framing; no forced re-exposure. |

Full detail in [`docs/PRD.md`](docs/PRD.md).

## Tech stack (default)

- **Expo SDK 56** + **React Native** + **TypeScript**
- **expo-router** (navigation), **Zustand** (state), **AsyncStorage** (persistence)
- **Audio playback** (guided rehearsal) via Expo audio
- Any AI / backend goes through the **Anthropic Claude proxy** — **no API keys in the client**

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Run instructions

```bash
# install
npm install

# start the Expo dev server
npx expo start

# typecheck (must pass with zero errors)
npx tsc --noEmit
```

> This is a **documentation package**. No app code ships here yet — a build agent implements against these docs. Start with [`AGENTS.md`](AGENTS.md).

## Doc map

- [`AGENTS.md`](AGENTS.md) — build-agent instructions and hard rules (read first).
- [`docs/PRD.md`](docs/PRD.md) — product requirements.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — stack, data model, conventions.
- [`docs/DESIGN.md`](docs/DESIGN.md) — visual system, voice, banned words.
- [`docs/BACKLOG.md`](docs/BACKLOG.md) — ordered tickets + definition of done.
- [`docs/specs/`](docs/specs/) — one spec per MVP feature.
