import { useState } from 'react'
import type { Store } from '../types'
import { lastWeeks } from '../lib/weeks'
import { FrequencyBars, IntensityLine, WeeksTable } from '../components/Charts'

export function ProgressScreen({ store }: { store: Store }) {
  const [asTable, setAsTable] = useState(false)
  const weeks = lastWeeks(store.debriefs, 8)

  const nightsLogged = store.debriefs.length
  const quietNights = store.debriefs.filter((d) => !d.hadNightmare).length
  const rehearsals = store.rehearsals.length
  const faced = store.debriefs.filter((d) => d.facedIt).length

  if (nightsLogged === 0) {
    return (
      <>
        <h1>Progress</h1>
        <p className="lede">The proof this works shows up here — one morning at a time.</p>
        <div className="card quiet">
          <p style={{ marginBottom: 0 }}>
            No mornings logged yet. After your first debrief, this screen tracks nightmare
            frequency and intensity week by week. Expect noise before trend — what usually moves
            first is how hard the nightmares hit, then how often they come.
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      <h1>Progress</h1>
      <p className="lede">
        Not linear, and that's normal. Watch the weeks, not the nights.
      </p>

      <div className="tiles">
        <div className="tile">
          <div className="value">{nightsLogged}</div>
          <div className="label">mornings logged</div>
        </div>
        <div className="tile">
          <div className="value">{quietNights}</div>
          <div className="label">quiet nights</div>
        </div>
        <div className="tile">
          <div className="value">{rehearsals}</div>
          <div className="label">rehearsals done</div>
        </div>
        <div className="tile">
          <div className="value">{faced}</div>
          <div className="label">times you faced it</div>
        </div>
      </div>

      <div className="row" style={{ justifyContent: 'flex-end', marginBottom: 8 }}>
        <button className="linklike" onClick={() => setAsTable((t) => !t)}>
          {asTable ? 'View as charts' : 'View as table'}
        </button>
      </div>

      {asTable ? (
        <WeeksTable weeks={weeks} />
      ) : (
        <>
          <FrequencyBars weeks={weeks} />
          <IntensityLine weeks={weeks} />
        </>
      )}
    </>
  )
}
