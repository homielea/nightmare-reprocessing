import { useEffect, useRef, useState } from 'react'
import type { Rewrite, Store } from '../types'
import { uid } from '../store'

const INTENTION_PRESETS = [
  'Turn and face it.',
  'Turn and ask it what it wants.',
  'Stop running and stand still.',
  'Say: this is my dream, and I decide how it ends.',
]

const REHEARSAL_SECONDS = 90

export function RewriteScreen(props: {
  store: Store
  update: (u: (s: Store) => Store) => void
  goToNightmares: () => void
}) {
  const { store, update } = props
  const nightmare = store.nightmares.find((n) => n.id === store.workingNightmareId) ?? null
  const rewrite = nightmare
    ? store.rewrites.find((r) => r.nightmareId === nightmare.id) ?? null
    : null

  const [newEnding, setNewEnding] = useState(rewrite?.newEnding ?? '')
  const [intention, setIntention] = useState(rewrite?.intention ?? '')
  const [rehearsing, setRehearsing] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(REHEARSAL_SECONDS)
  const [justLogged, setJustLogged] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    setNewEnding(rewrite?.newEnding ?? '')
    setIntention(rewrite?.intention ?? '')
    // Reset drafts when switching working nightmare.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nightmare?.id])

  useEffect(() => {
    if (!rehearsing) return
    timer.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(timer.current!)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [rehearsing])

  if (!nightmare) {
    return (
      <>
        <h1>Rewrite the ending</h1>
        <p className="lede">This is where the work happens — but it needs a nightmare first.</p>
        <div className="card quiet">
          <p>Capture the nightmare that keeps coming back, then return here to rewrite how it ends.</p>
          <button className="primary" onClick={props.goToNightmares}>
            Capture a nightmare
          </button>
        </div>
      </>
    )
  }

  const saveRewrite = () => {
    const now = new Date().toISOString()
    update((s) => {
      const existing = s.rewrites.find((r) => r.nightmareId === nightmare.id)
      if (existing) {
        return {
          ...s,
          rewrites: s.rewrites.map((r) =>
            r.id === existing.id ? { ...r, newEnding, intention, updatedAt: now } : r,
          ),
        }
      }
      const created: Rewrite = {
        id: uid(),
        nightmareId: nightmare.id,
        newEnding,
        intention,
        createdAt: now,
        updatedAt: now,
      }
      return { ...s, rewrites: [...s.rewrites, created] }
    })
  }

  const rehearsalCount = rewrite
    ? store.rehearsals.filter((r) => r.rewriteId === rewrite.id).length
    : 0

  const canRehearse = !!rewrite && rewrite.newEnding.trim() && rewrite.intention.trim()
  const dirty = newEnding !== (rewrite?.newEnding ?? '') || intention !== (rewrite?.intention ?? '')

  const startRehearsal = () => {
    setSecondsLeft(REHEARSAL_SECONDS)
    setJustLogged(false)
    setRehearsing(true)
  }

  const logRehearsal = () => {
    if (!rewrite) return
    update((s) => ({
      ...s,
      rehearsals: [...s.rehearsals, { id: uid(), rewriteId: rewrite.id, completedAt: new Date().toISOString() }],
    }))
    setRehearsing(false)
    setJustLogged(true)
  }

  return (
    <>
      <h1>Rewrite the ending</h1>
      <p className="lede">
        Working on: <strong>{nightmare.title}</strong>. You don't have to relive it — you only need
        enough of the beginning to change where it goes.
      </p>

      {!rehearsing && (
        <>
          <div className="card">
            <h2>The new ending</h2>
            <label className="field">
              <span>
                From the moment it usually turns bad, write what happens instead. Specific and
                vivid beats triumphant — it doesn't have to be a victory. Different and safe is
                enough.
              </span>
              <textarea
                value={newEnding}
                onChange={(e) => setNewEnding(e.target.value)}
                placeholder="e.g. When I reach the hallway, the lights come on. I stop. I turn around. The footsteps stop too. I ask out loud what it wants, and the hallway becomes my grandmother's kitchen…"
                style={{ minHeight: 130 }}
              />
            </label>
            <label className="field">
              <span>
                Your one brave move — a single sentence you'll carry into the dream. When the
                nightmare starts, this is the move you make.
              </span>
              <input
                type="text"
                value={intention}
                onChange={(e) => setIntention(e.target.value)}
                placeholder="Turn and ask it what it wants."
              />
            </label>
            <div className="chips" style={{ marginBottom: 12 }}>
              {INTENTION_PRESETS.map((p) => (
                <button key={p} type="button" className="chip" onClick={() => setIntention(p)}>
                  {p}
                </button>
              ))}
            </div>
            <button
              className="primary"
              onClick={saveRewrite}
              disabled={!newEnding.trim() || !intention.trim() || !dirty}
            >
              {rewrite ? (dirty ? 'Save changes' : 'Saved') : 'Save rewrite'}
            </button>
          </div>

          <div className="card">
            <h2>Rehearse it</h2>
            <p className="small">
              Once a day, for one to two weeks. You're not trying to force a lucid dream — you're
              making the new version the familiar one, so your sleeping mind reaches for it.
            </p>
            {rehearsalCount > 0 && (
              <p className="small">
                Rehearsed <strong>{rehearsalCount}</strong> time{rehearsalCount === 1 ? '' : 's'} so far.
              </p>
            )}
            {justLogged && <p className="small" style={{ color: 'var(--good)' }}>Rehearsal logged. That's the work — see you tomorrow.</p>}
            <button className="primary" onClick={startRehearsal} disabled={!canRehearse || dirty}>
              Begin rehearsal
            </button>
            {(!canRehearse || dirty) && (
              <div className="hint">Save a new ending and a brave move first.</div>
            )}
          </div>
        </>
      )}

      {rehearsing && rewrite && (
        <div className="card">
          <h2>Rehearsal</h2>
          <ol className="steps">
            <li>Read your new ending slowly, once. Let it be ordinary — as if remembering something that already happened.</li>
            <li>
              Close your eyes. Play the dream from the start, and when it reaches the turn, let it
              go the new way. Stay with it until the timer ends.
            </li>
            <li>Say your brave move once, out loud or silently.</li>
          </ol>
          <div className="mono-quote">{rewrite.newEnding}</div>
          <div className="mono-quote">
            <strong>{rewrite.intention}</strong>
          </div>
          <div className="breath">
            <div className="count" aria-live="polite">
              {secondsLeft > 0
                ? `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`
                : 'Done'}
            </div>
          </div>
          <div className="row">
            <button className="primary" onClick={logRehearsal} disabled={secondsLeft > 0}>
              Mark rehearsed
            </button>
            <button className="ghost" onClick={() => setRehearsing(false)}>
              Stop early
            </button>
          </div>
        </div>
      )}
    </>
  )
}
