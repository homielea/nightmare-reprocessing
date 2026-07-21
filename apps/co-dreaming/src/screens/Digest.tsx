import { GroupedBarChart } from '@fable/charts'
import type { Store } from '../types'
import { detectOverlaps } from '../lib/overlaps'
import { lastWeeks, sharedSymbolCounts } from '../lib/weeks'

export function DigestScreen({ store }: { store: Store }) {
  const names: [string, string] = [store.names.a || 'You', store.names.b || 'Them']
  const weeks = lastWeeks(store.dreams, 6)
  const thisWeek = weeks[weeks.length - 1]
  const overlaps = detectOverlaps(store.dreams)
  const uncanniest = overlaps[0] ?? null
  const shared = sharedSymbolCounts(store.dreams).slice(0, 6)

  if (store.dreams.length === 0) {
    return (
      <>
        <h1>The digest</h1>
        <p className="lede">Your week of dreams, folded into one page.</p>
        <div className="card quiet">
          <p style={{ marginBottom: 0 }}>
            Once there are dreams in the journal, this becomes a weekly read: who dreamed more,
            what you both keep returning to, and the single strangest coincidence of the week.
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      <h1>The digest</h1>
      <p className="lede">Your week of dreams, folded into one page. Best read together.</p>

      <div className="tiles">
        <div className="tile">
          <div className="value">{thisWeek.aDreams}</div>
          <div className="label">{names[0]}'s dreams this week</div>
        </div>
        <div className="tile">
          <div className="value">{thisWeek.bDreams}</div>
          <div className="label">{names[1]}'s dreams this week</div>
        </div>
        <div className="tile">
          <div className="value">{thisWeek.overlaps}</div>
          <div className="label">overlaps this week</div>
        </div>
        <div className="tile">
          <div className="value">{store.dreams.length}</div>
          <div className="label">dreams kept, all time</div>
        </div>
      </div>

      {uncanniest && (
        <div className="card">
          <h2>The uncanniest thing lately</h2>
          <p className="small" style={{ marginBottom: 8 }}>
            You both dreamed of <strong>{uncanniest.symbol}</strong>
            {uncanniest.kind === 'same night'
              ? ' on the same night.'
              : uncanniest.gapDays === 1
                ? ', one night apart.'
                : `, ${uncanniest.gapDays} nights apart.`}
          </p>
          <div className="prompt">{uncanniest.prompt}</div>
        </div>
      )}

      <GroupedBarChart
        title="Dreams per week"
        sub="Last 6 weeks, side by side"
        ariaLabel="Grouped bar chart of dreams logged per week by each person"
        seriesNames={names}
        groups={weeks.map((w) => ({
          label: w.label,
          values: [w.aDreams, w.bDreams],
          tipTitle: `${names[0]} ${w.aDreams} · ${names[1]} ${w.bDreams}`,
          tipSub: `wk of ${w.label}${w.overlaps ? ` · ${w.overlaps} overlap${w.overlaps === 1 ? '' : 's'}` : ''}`,
        }))}
      />

      {shared.length > 0 && (
        <div className="card">
          <h2>What you both keep dreaming</h2>
          <p className="small">Symbols that live in both your heads, all time.</p>
          <div className="chips">
            {shared.map(([s, c]) => (
              <span key={s} className="chip tag on">
                {s} × {c}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
