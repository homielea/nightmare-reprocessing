import type { Store } from '../types'
import { detectMoodEchoes, detectOverlaps, excerpt } from '../lib/overlaps'

export function OverlapsScreen(props: { store: Store; goToUs: () => void }) {
  const { store } = props
  const names = { a: store.names.a || 'You', b: store.names.b || 'Them' }
  const hasTheirs = store.dreams.some((d) => d.personId === 'b')
  const overlaps = detectOverlaps(store.dreams)
  const echoes = detectMoodEchoes(store.dreams).filter(
    (e) => !overlaps.some((o) => o.a.id === e.a.id && o.b.id === e.b.id),
  )

  if (!hasTheirs) {
    return (
      <>
        <h1>Overlaps</h1>
        <p className="lede">This is where it gets uncanny — but it takes two.</p>
        <div className="card quiet">
          <p>
            Your journal is one half of the circuit. When {store.names.b ?? 'your person'}'s
            dreams arrive, this screen starts finding the nights your heads wandered to the same
            places.
          </p>
          <button className="primary" onClick={props.goToUs}>
            Bring them in
          </button>
        </div>
      </>
    )
  }

  const gapLine = (o: (typeof overlaps)[number]) =>
    o.kind === 'same night'
      ? 'The same night.'
      : o.gapDays === 1
        ? 'One night apart.'
        : `${o.gapDays} nights apart.`

  return (
    <>
      <h1>Overlaps</h1>
      <p className="lede">The places your dreams touched, most recent seven nights of reach.</p>

      {overlaps.length === 0 && echoes.length === 0 && (
        <div className="card quiet">
          <p style={{ marginBottom: 0 }}>
            Nothing overlapping just now. That's normal — the uncanny doesn't perform on demand.
            Keep logging; it tends to show up the week you stop watching for it.
          </p>
        </div>
      )}

      {overlaps.map((o) => (
        <div key={o.symbol} className="card">
          <div className="overlap-symbol">You both dreamed: {o.symbol}</div>
          <div className="byline">{gapLine(o)}</div>
          <div className="excerpt">
            <span className="who">
              {names.a} · {o.a.date}
            </span>
            {excerpt(o.a)}
          </div>
          <div className="excerpt">
            <span className="who">
              {names.b} · {o.b.date}
            </span>
            {excerpt(o.b)}
          </div>
          <div className="prompt">{o.prompt}</div>
        </div>
      ))}

      {echoes.length > 0 && (
        <div className="card">
          <h2>Mood echoes</h2>
          <p className="small">No shared symbol — just the same feeling, the same nights.</p>
          {echoes.map((e) => (
            <div key={e.mood} className="byline" style={{ marginBottom: 8 }}>
              <span className="dot a" aria-hidden />
              <span className="dot b" aria-hidden />
              Both of you: <em>{e.mood}</em>
              {e.gapDays === 0 ? ' — same night' : ' — a night apart'}
            </div>
          ))}
        </div>
      )}
    </>
  )
}
