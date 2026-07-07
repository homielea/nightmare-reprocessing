import { useState } from 'react'
import type { PersonId, Store } from '../types'

export function JournalScreen({ store }: { store: Store }) {
  const [personFilter, setPersonFilter] = useState<PersonId | null>(null)
  const [symbolFilter, setSymbolFilter] = useState<string | null>(null)

  const names = { a: store.names.a || 'You', b: store.names.b || 'Them' }
  const dreams = [...store.dreams]
    .sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : x.createdAt < y.createdAt ? 1 : -1))
    .filter((d) => (personFilter ? d.personId === personFilter : true))
    .filter((d) => (symbolFilter ? d.symbols.includes(symbolFilter) : true))

  const allSymbols = [...new Set(store.dreams.flatMap((d) => d.symbols))].sort()

  const fmt = (date: string) => {
    const [y, m, d] = date.split('-').map(Number)
    return new Date(y, m - 1, d).toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <>
      <h1>The journal</h1>
      <p className="lede">Both your nights, shelved together.</p>

      {store.dreams.length === 0 ? (
        <div className="card quiet">
          <p style={{ marginBottom: 0 }}>
            Empty so far. Log the first dream — even one line — and the shelf starts filling.
          </p>
        </div>
      ) : (
        <>
          <div className="chips" style={{ marginBottom: 8 }}>
            {(['a', 'b'] as PersonId[]).map((p) => (
              <button
                key={p}
                type="button"
                className={personFilter === p ? 'chip on' : 'chip'}
                onClick={() => setPersonFilter((cur) => (cur === p ? null : p))}
              >
                {names[p]}
              </button>
            ))}
          </div>
          {allSymbols.length > 0 && (
            <div className="chips" style={{ marginBottom: 14 }}>
              {allSymbols.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={symbolFilter === s ? 'chip on' : 'chip'}
                  onClick={() => setSymbolFilter((cur) => (cur === s ? null : s))}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {dreams.map((d) => (
            <div key={d.id} className={`card dream person-${d.personId}`}>
              <div className="byline">
                <span className={`dot ${d.personId}`} aria-hidden />
                {names[d.personId]} · {fmt(d.date)}
                {d.moods.length > 0 && <> · {d.moods.join(', ')}</>}
              </div>
              <p className="small" style={{ marginBottom: d.symbols.length ? 8 : 0 }}>
                {d.text}
              </p>
              {d.symbols.length > 0 && (
                <div className="chips">
                  {d.symbols.map((s) => (
                    <span key={s} className="chip tag">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {dreams.length === 0 && (
            <div className="card quiet">
              <p style={{ marginBottom: 0 }}>Nothing matches that filter.</p>
            </div>
          )}
        </>
      )}
    </>
  )
}
