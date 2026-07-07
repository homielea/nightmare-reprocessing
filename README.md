# Facing — nightmare reprocessing

A practice app for people with **recurring nightmares**, built around
[Image Rehearsal Therapy](https://en.wikipedia.org/wiki/Imagery_rehearsal_therapy) (IRT):
awake and safe, you rewrite how the nightmare ends, rehearse the new version daily, and
carry **one pre-loaded brave move** into the dream — then log each morning whether the
dream shifted and whether you took it.

Not a lucid-dreaming toy. A painkiller: the outcome that matters is nightmare
frequency and intensity going down, and the app measures exactly that.

## The five screens

| Screen | What it does |
|---|---|
| **Nightmares** | Capture the recurring nightmare, tag its themes and its *tells* (the cues that reappear every night), track patterns. |
| **Rewrite** | The IRT core: rewrite the ending from the point it turns bad, choose one brave move ("turn and ask it what it wants"), and run a guided 90-second daily rehearsal. |
| **Train** | Daytime lucidity training: reality checks tied to the nightmare's own cues, plus a pre-sleep intention ritual. |
| **Morning** | Debrief: did it come, how hard, did it shift, were you lucid, did you face it. One tap-through per morning. |
| **Progress** | Weekly nightmare frequency and intensity trends, quiet-night and faced-it counts. |

## Safety posture

- Positioned as a self-help practice, **not** treatment; makes no clinical claims.
- Crisis resources (988, findahelpline.com) are visible on every screen.
- Copy avoids re-exposure: capture asks for "the outline", and the rewrite starts
  *before* the worst part.

## Stack

- React 18 + TypeScript + Vite
- Local-first: everything lives in `localStorage` — no accounts, no server, nothing
  leaves the device
- No runtime dependencies beyond React; charts are hand-rolled inline SVG

## Develop

```bash
npm install
npm run dev      # dev server
npm run build    # typecheck + production build
npm run preview  # serve the build
```
