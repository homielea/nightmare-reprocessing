import { BarChart, LineChart } from '@fable/charts'
import type { WeekPoint } from '../lib/weeks'

export function FrequencyBars({ weeks }: { weeks: WeekPoint[] }) {
  return (
    <BarChart
      title="Nightmares per week"
      sub={`From your morning check-ins, last ${weeks.length} weeks`}
      ariaLabel="Bar chart of nightmares per week"
      points={weeks.map((w) => ({
        label: w.label,
        value: w.nightmares,
        tipTitle: `${w.nightmares} nightmare${w.nightmares === 1 ? '' : 's'}`,
        tipSub: `wk of ${w.label} · ${w.nightsLogged} night${w.nightsLogged === 1 ? '' : 's'} logged`,
      }))}
    />
  )
}

export function IntensityLine({ weeks }: { weeks: WeekPoint[] }) {
  return (
    <LineChart
      title="How hard the nightmares hit"
      sub="Average intensity (1–5) in weeks that had any · intensity often eases before frequency does"
      ariaLabel="Line chart of average nightmare intensity per week"
      yMax={5}
      points={weeks.map((w) => ({
        label: w.label,
        value: w.avgIntensity,
        tipTitle:
          w.avgIntensity != null
            ? `Avg intensity ${w.avgIntensity.toFixed(1)} / 5`
            : 'No nightmares logged',
        tipSub: `wk of ${w.label}`,
      }))}
    />
  )
}

export function WeeksTable({ weeks }: { weeks: WeekPoint[] }) {
  return (
    <div className="card">
      <table className="data">
        <thead>
          <tr>
            <th>Week of</th>
            <th>Nights logged</th>
            <th>Nightmares</th>
            <th>Avg intensity</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w.weekStart}>
              <td>{w.label}</td>
              <td>{w.nightsLogged}</td>
              <td>{w.nightmares}</td>
              <td>{w.avgIntensity != null ? w.avgIntensity.toFixed(1) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
