import { useState } from 'react'
import type { Debrief, Intensity, Store } from '../types'
import { uid, todayKey } from '../store'
import { YesNo } from '@fable/ui'
import { IntensityScale } from '../components/IntensityScale'

export function MorningScreen(props: { store: Store; update: (u: (s: Store) => Store) => void }) {
  const { store, update } = props
  const today = todayKey()
  const existing = store.debriefs.find((d) => d.date === today) ?? null

  const [hadNightmare, setHadNightmare] = useState<boolean | null>(existing?.hadNightmare ?? null)
  const [intensity, setIntensity] = useState<Intensity | null>(existing?.intensity ?? null)
  const [dreamShifted, setDreamShifted] = useState<boolean | null>(existing?.dreamShifted ?? null)
  const [becameLucid, setBecameLucid] = useState<boolean | null>(existing?.becameLucid ?? null)
  const [facedIt, setFacedIt] = useState<boolean | null>(existing?.facedIt ?? null)
  const [notes, setNotes] = useState(existing?.notes ?? '')
  const [saved, setSaved] = useState(false)

  const save = () => {
    if (hadNightmare === null) return
    const entry: Debrief = {
      id: existing?.id ?? uid(),
      date: today,
      hadNightmare,
      intensity: hadNightmare ? intensity : null,
      dreamShifted: hadNightmare ? dreamShifted : null,
      becameLucid: hadNightmare ? becameLucid : null,
      facedIt: hadNightmare ? facedIt : null,
      notes: notes.trim(),
    }
    update((s) => ({
      ...s,
      debriefs: [entry, ...s.debriefs.filter((d) => d.date !== today)],
    }))
    setSaved(true)
  }

  const recent = [...store.debriefs].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 7)

  return (
    <>
      <h1>Morning debrief</h1>
      <p className="lede">Before the day gets loud — what happened last night?</p>

      <div className="card">
        <div className="field">
          <span className="field-label">Did the nightmare come?</span>
          <YesNo
            value={hadNightmare}
            onChange={(v) => {
              setHadNightmare(v)
              setSaved(false)
            }}
            yes="Yes"
            no="No — quiet night"
          />
        </div>

        {hadNightmare && (
          <>
            <div className="field">
              <span className="field-label">How hard did it hit?</span>
              <IntensityScale
                value={intensity}
                onChange={(v) => {
                  setIntensity(v)
                  setSaved(false)
                }}
              />
            </div>
            <div className="field">
              <span className="field-label">Was anything different from the usual version?</span>
              <YesNo
                value={dreamShifted}
                onChange={(v) => {
                  setDreamShifted(v)
                  setSaved(false)
                }}
                yes="It shifted"
                no="Same as always"
              />
              <div className="hint">
                A new detail, a softer ending, waking earlier — shifts count even when they're
                small. This is usually the first thing that moves.
              </div>
            </div>
            <div className="field">
              <span className="field-label">Did you realize you were dreaming?</span>
              <YesNo
                value={becameLucid}
                onChange={(v) => {
                  setBecameLucid(v)
                  setSaved(false)
                }}
              />
            </div>
            <div className="field">
              <span className="field-label">Did you take your brave move?</span>
              <YesNo
                value={facedIt}
                onChange={(v) => {
                  setFacedIt(v)
                  setSaved(false)
                }}
                yes="I faced it"
                no="Not this time"
              />
              <div className="hint">
                "Not this time" is data, not failure. Most people rehearse for a while before the
                move shows up in the dream.
              </div>
            </div>
          </>
        )}

        <label className="field">
          <span>Anything worth keeping? (optional)</span>
          <textarea
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value)
              setSaved(false)
            }}
            placeholder="Fragments are fine."
            style={{ minHeight: 70 }}
          />
        </label>

        <button className="primary" onClick={save} disabled={hadNightmare === null || saved}>
          {saved ? 'Logged for today' : existing ? 'Update this morning' : 'Log this morning'}
        </button>
        {saved && !hadNightmare && (
          <div className="hint" style={{ color: 'var(--good)' }}>
            A quiet night, counted. Those add up — you'll see it on Progress.
          </div>
        )}
        {saved && facedIt && (
          <div className="hint" style={{ color: 'var(--good)' }}>
            You turned around inside your own nightmare. That's the whole practice.
          </div>
        )}
      </div>

      {recent.length > 0 && (
        <div className="card">
          <h2>Last nights</h2>
          <table className="data">
            <tbody>
              {recent.map((d) => (
                <tr key={d.date}>
                  <td>{d.date.slice(5)}</td>
                  <td>{d.hadNightmare ? `nightmare · ${d.intensity ?? '—'}/5` : 'quiet'}</td>
                  <td>
                    {d.hadNightmare
                      ? [d.dreamShifted ? 'shifted' : null, d.becameLucid ? 'lucid' : null, d.facedIt ? 'faced it' : null]
                          .filter(Boolean)
                          .join(' · ') || '—'
                      : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
