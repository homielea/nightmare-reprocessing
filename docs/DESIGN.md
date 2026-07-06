# Design — Nightmare Reprocessing

The design job is to make the app feel like **relief, not a game**. Calm, safe, plain, and serious — a hand on the shoulder, not a cheerleader. Every choice should lower arousal, never raise it.

## 1. Visual system

**Mood:** quiet, nocturnal, grounding. The user often opens this at night, distressed, or first thing on waking. Nothing should startle, flash, or perform.

- **Palette:** deep, low-luminance neutrals (ink/slate) with soft, muted accent (a calm dawn tone). Dark-first, since much use is nighttime. High contrast for legibility, but no harsh pure-white-on-black glare.
- **Typography:** large, humane, readable type; generous line height. No condensed or "techy" faces. Plain-language sizing — comfortable to read half-awake.
- **Space:** lots of breathing room. One primary action per screen. Never crowd a distressed user.
- **Motion:** slow, soft, optional. Gentle fades only. **No** confetti, no bouncing, no celebratory bursts, no aggressive haptics. Motion can be reduced/disabled.
- **Imagery:** abstract and calming (soft gradients, gentle shapes). Never literal nightmare imagery; never anything frightening.

## 2. Components

Reuse these; do not invent parallel variants.

- **`CrisisHelpButton`** — persistent, always-reachable "Get help now" affordance (header/settings). Calm styling, unmissable, never behind a paywall. Routes to `/crisis`.
- **`ScreenScaffold`** — standard safe-area layout with room for the crisis affordance and a single primary action.
- **`PrimaryButton` / `QuietButton`** — one clear primary action; secondary actions are quiet, never competing.
- **`StopControl`** — always-available "Pause" / "I need to stop" control on capture, rewrite, and rehearsal flows. Stopping is framed as fine, never a failure.
- **`IntensityScale`** — gentle 1–5 rating (no scary iconography).
- **`ThemeTag` / `CueTag`** — soft chips for recurring themes and lucidity cues.
- **`GentleCard`** — content container with soft edges for prompts and summaries.
- **`AudioPlayer`** — minimal guided-rehearsal player (play/pause/stop), used in the IRT rehearsal flow only.
- **`TrendChart`** — honest, understated frequency/intensity chart for the progress view. No triumphant styling.
- **`SupportNote`** — recurring inline reminder that this complements, and does not replace, professional care.

## 3. Voice & copy rules

- **Serious relief.** Warm, steady, plain. Speak like a calm, competent guide who takes the user's pain seriously.
- **Second person, short sentences.** "You can stop any time." Concrete and gentle.
- **Non-clinical but not flippant.** No diagnosis, no jargon, no false cheer. Never minimize ("it's just a dream").
- **Consent and control in the copy.** Always remind the user they set the pace and can stop.
- **Adjunct framing.** Where a user might expect clinical support, include the "not a substitute for professional help" note and the crisis affordance.
- **Honest about outcomes.** "Many people see fewer, less intense nightmares over time" — never "this will cure/fix your nightmares."
- **The IRT mechanic stays central.** Copy consistently reinforces rewrite → rehearse → notice the cue → take your one brave move.

### Sample copy (approved tone)

- Capture: "When you're ready, tell me a little about the dream. Only as much as feels okay. You can stop any time."
- Rewrite: "Let's write a new ending — one where you're safe. This is yours to shape."
- Rehearsal: "We'll picture the new ending together, slowly. Pause whenever you need to."
- Debrief: "How did last night go? No wrong answers."
- Progress: "Here's how your nights have been trending. Small changes count."

## 4. BANNED words & framings

Do not use these (they break the serious-relief, non-clinical, non-game tone):

**Game / novelty framing**
- "game," "play," "fun," "cool," "awesome," "epic," "superpower," "dream powers," "level up," "unlock," "achievement," "score," "win," "streak" (as pressure), "gamify," "quest," "adventure," "explore your dreams for fun."

**Hype / celebration**
- "amazing," "magic," "🎉 / confetti," "crush it," "boom," "🔥," exclamation-heavy hype.

**Clinical / overclaiming**
- "treat," "cure," "heal your PTSD," "therapy" (as a claim the app provides it), "diagnosis," "diagnose," "clinically proven to cure," "medical treatment," "guaranteed results," "eliminate your nightmares."

**Minimizing / dismissive**
- "just a dream," "don't worry," "relax, it's nothing," "get over it."

When in doubt, choose the calmer, plainer, more honest word. If a needed concept has no safe wording, flag it for clinician review rather than guessing.
