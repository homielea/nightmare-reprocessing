import type { Store } from '../types'
import { uid, todayKey } from '../store'

export function TrainScreen(props: {
  store: Store
  update: (u: (s: Store) => Store) => void
  goToNightmares: () => void
}) {
  const { store, update } = props
  const nightmare = store.nightmares.find((n) => n.id === store.workingNightmareId) ?? null
  const rewrite = nightmare
    ? store.rewrites.find((r) => r.nightmareId === nightmare.id) ?? null
    : null

  const today = todayKey()
  const todayChecks = store.checks.filter((c) => c.at.startsWith(today))
  const last7 = new Set(
    store.checks
      .map((c) => c.at.slice(0, 10))
      .filter((d) => {
        const dt = new Date(d)
        return (Date.now() - dt.getTime()) / 86400000 < 7
      }),
  ).size

  const logCheck = (cue: string) =>
    update((s) => ({
      ...s,
      checks: [...s.checks, { id: uid(), at: new Date().toISOString(), cue }],
    }))

  if (!nightmare) {
    return (
      <>
        <h1>Daytime training</h1>
        <p className="lede">Lucidity is a daytime habit that pays off at night.</p>
        <div className="card quiet">
          <p>Capture a nightmare first — its recurring details become the cues you'll train on.</p>
          <button className="primary" onClick={props.goToNightmares}>
            Capture a nightmare
          </button>
        </div>
      </>
    )
  }

  const cues = nightmare.cues

  return (
    <>
      <h1>Daytime training</h1>
      <p className="lede">
        Your nightmare has tells. Train yourself to notice them while awake, and one night you'll
        notice them while asleep.
      </p>

      <div className="card">
        <h2>The reality check</h2>
        <p className="small">
          Whenever you see one of your cues today — or anything that faintly resembles it — pause
          for ten seconds:
        </p>
        <ol className="steps">
          <li>Ask, seriously: <em>am I dreaming right now?</em> Don't auto-answer. Actually check.</li>
          <li>Look at your hands. Read a line of text, look away, read it again. In dreams, details won't hold still.</li>
          <li>
            {rewrite?.intention
              ? <>Say your move once: <em>{rewrite.intention}</em></>
              : <>Say your brave move once (set it on the Rewrite screen).</>}
          </li>
        </ol>
      </div>

      <div className="card">
        <h2>Your cues</h2>
        {cues.length > 0 ? (
          <>
            <p className="small">Tap when a cue (or its daytime cousin) catches your eye.</p>
            <div className="chips">
              {cues.map((c) => (
                <button key={c} type="button" className="chip" onClick={() => logCheck(c)}>
                  ✓ {c}
                </button>
              ))}
              <button type="button" className="chip" onClick={() => logCheck('unprompted')}>
                ✓ unprompted check
              </button>
            </div>
          </>
        ) : (
          <p className="small">
            <em>{nightmare.title}</em> has no cues yet. Add its recurring details on the Nightmares
            screen — a place, a sound, an object — and they'll appear here.
          </p>
        )}
      </div>

      <div className="tiles">
        <div className="tile">
          <div className="value">{todayChecks.length}</div>
          <div className="label">checks today · 3+ is plenty</div>
        </div>
        <div className="tile">
          <div className="value">{last7}/7</div>
          <div className="label">days practiced this week</div>
        </div>
      </div>

      <div className="card">
        <h2>Tonight, as you fall asleep</h2>
        <p className="small" style={{ marginBottom: 0 }}>
          Repeat softly, a few times, like setting an alarm:{' '}
          <em>
            "If I see {cues[0] ?? 'the nightmare starting'}, I'll know I'm dreaming — and{' '}
            {rewrite?.intention ? `I will ${lowerFirst(rewrite.intention)}` : 'I will make my move'}
          </em>
          "
        </p>
      </div>
    </>
  )
}

function lowerFirst(s: string): string {
  const t = s.trim().replace(/\.$/, '')
  return t.charAt(0).toLowerCase() + t.slice(1)
}
