import { useState } from 'react'
import type { Intensity, Nightmare, Store } from '../types'
import { INTENSITY_LABELS } from '../types'
import { uid } from '../store'
import { TagInput } from '@fable/ui'
import { IntensityScale } from '../components/IntensityScale'

const THEME_SUGGESTIONS = ['being chased', 'losing someone', 'trapped', 'falling', 'intruder', 'drowning', 'back there again']

export function NightmaresScreen(props: {
  store: Store
  update: (u: (s: Store) => Store) => void
  goToRewrite: () => void
}) {
  const { store, update } = props
  const [capturing, setCapturing] = useState(store.nightmares.length === 0)
  const [title, setTitle] = useState('')
  const [narrative, setNarrative] = useState('')
  const [themes, setThemes] = useState<string[]>([])
  const [cues, setCues] = useState<string[]>([])
  const [intensity, setIntensity] = useState<Intensity | null>(null)

  const save = () => {
    if (!title.trim() || intensity == null) return
    const n: Nightmare = {
      id: uid(),
      createdAt: new Date().toISOString(),
      title: title.trim(),
      narrative: narrative.trim(),
      themes,
      cues,
      intensity,
    }
    update((s) => ({
      ...s,
      nightmares: [n, ...s.nightmares],
      workingNightmareId: s.workingNightmareId ?? n.id,
    }))
    setTitle('')
    setNarrative('')
    setThemes([])
    setCues([])
    setIntensity(null)
    setCapturing(false)
  }

  const themeCounts = new Map<string, number>()
  for (const n of store.nightmares)
    for (const t of n.themes) themeCounts.set(t, (themeCounts.get(t) ?? 0) + 1)
  const recurring = [...themeCounts.entries()].filter(([, c]) => c > 1).sort((a, b) => b[1] - a[1])

  return (
    <>
      <h1>Your nightmares</h1>
      <p className="lede">
        Write it down once, in daylight. You're not reliving it — you're taking its measurements.
      </p>

      {!store.onboardingDismissed && (
        <div className="notice">
          <p>
            <strong>How this works.</strong> This practice is based on Image Rehearsal Therapy, a
            well-studied technique for recurring nightmares. The idea: awake and safe, you rewrite
            how the nightmare ends, rehearse the new version until it's familiar, and carry one
            simple intention into the dream. Many people see nightmares lose force in 1–3 weeks of
            daily rehearsal.
          </p>
          <p style={{ marginBottom: 0 }}>
            <button className="linklike" onClick={() => props.update((s) => ({ ...s, onboardingDismissed: true }))}>
              Got it
            </button>
          </p>
        </div>
      )}

      {capturing ? (
        <div className="card">
          <h2>Capture a nightmare</h2>
          <label className="field">
            <span>What would you call it?</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. The hallway one"
            />
          </label>
          <label className="field">
            <span>What happens in it — just the outline</span>
            <textarea
              value={narrative}
              onChange={(e) => setNarrative(e.target.value)}
              placeholder="A few sentences is enough. Stop before the worst part if you want — you only need the shape of it."
            />
          </label>
          <TagInput
            label="Recurring themes"
            placeholder="Type a theme and press Enter"
            values={themes}
            onChange={setThemes}
            suggestions={THEME_SUGGESTIONS}
          />
          <TagInput
            label="Its tells — details that show up every time"
            hint="A place, a sound, an object, a person. These become your lucidity cues: the things that will tip you off, in the dream, that you're dreaming."
            placeholder="e.g. the long hallway, my old car, that ringing"
            values={cues}
            onChange={setCues}
          />
          <div className="field">
            <span className="field-label">How hard does it hit?</span>
            <IntensityScale value={intensity} onChange={setIntensity} />
          </div>
          <div className="row">
            <button className="primary" onClick={save} disabled={!title.trim() || intensity == null}>
              Save nightmare
            </button>
            {store.nightmares.length > 0 && (
              <button className="ghost" onClick={() => setCapturing(false)}>
                Cancel
              </button>
            )}
          </div>
        </div>
      ) : (
        <button className="primary" style={{ marginBottom: 14 }} onClick={() => setCapturing(true)}>
          + Capture a nightmare
        </button>
      )}

      {recurring.length > 0 && (
        <div className="card">
          <h2>Patterns</h2>
          <p className="small">Themes that keep coming back. The repetition is the way in — a recurring dream is a predictable dream.</p>
          <div className="chips">
            {recurring.map(([t, c]) => (
              <span key={t} className="chip tag on">
                {t} × {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {store.nightmares.map((n) => {
        const isWorking = store.workingNightmareId === n.id
        return (
          <div className="card" key={n.id}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ marginBottom: 4 }}>{n.title}</h2>
              <span className="chip tag">{INTENSITY_LABELS[n.intensity]}</span>
            </div>
            {n.narrative && <p className="small">{n.narrative}</p>}
            {(n.themes.length > 0 || n.cues.length > 0) && (
              <div className="chips" style={{ marginBottom: 10 }}>
                {n.themes.map((t) => (
                  <span key={t} className="chip tag">
                    {t}
                  </span>
                ))}
                {n.cues.map((c) => (
                  <span key={c} className="chip tag">
                    cue: {c}
                  </span>
                ))}
              </div>
            )}
            <div className="row">
              {isWorking ? (
                <>
                  <span className="chip tag on">working on this one</span>
                  <button onClick={props.goToRewrite}>Rewrite its ending →</button>
                </>
              ) : (
                <button onClick={() => update((s) => ({ ...s, workingNightmareId: n.id }))}>
                  Work on this one
                </button>
              )}
            </div>
          </div>
        )
      })}

      {store.nightmares.length === 0 && !capturing && (
        <div className="card quiet">
          <p style={{ marginBottom: 0 }}>Nothing captured yet. Start with the one that keeps coming back.</p>
        </div>
      )}
    </>
  )
}
