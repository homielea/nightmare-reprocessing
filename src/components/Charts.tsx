import { useState } from 'react'
import type { WeekPoint } from '../lib/weeks'

const W = 480
const H = 190
const PAD = { top: 16, right: 12, bottom: 26, left: 30 }
const SERIES = '#3987e5' // categorical slot 1, dark-surface step
const GRID = '#2c2c2a'
const BASELINE = '#383835'
const MUTED = '#898781'

type Tip = { x: number; y: number; title: string; sub: string } | null

function useTip() {
  const [tip, setTip] = useState<Tip>(null)
  return { tip, setTip }
}

function TipBox({ tip }: { tip: Tip }) {
  if (!tip) return null
  return (
    <div className="tooltip" style={{ left: `${(tip.x / W) * 100}%`, top: `${(tip.y / H) * 100}%` }}>
      <div>{tip.title}</div>
      <div className="sub">{tip.sub}</div>
    </div>
  )
}

/** Integer axis for counts: step 1, 2, … so ticks never go fractional. */
function niceMax(n: number): number {
  const step = Math.max(1, Math.ceil(n / 4))
  return step * 4
}

function yTicks(max: number): number[] {
  const step = max / 4
  const out: number[] = []
  for (let v = 0; v <= max; v += step) out.push(v)
  return out
}

export function FrequencyBars({ weeks }: { weeks: WeekPoint[] }) {
  const { tip, setTip } = useTip()
  const max = niceMax(Math.max(1, ...weeks.map((w) => w.nightmares)))
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const slot = plotW / weeks.length
  const barW = Math.min(22, slot * 0.5)
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH

  return (
    <div className="chart-card card" onMouseLeave={() => setTip(null)}>
      <div className="chart-title">Nightmares per week</div>
      <div className="chart-sub">From your morning check-ins, last {weeks.length} weeks</div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bar chart of nightmares per week">
        {yTicks(max).map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke={v === 0 ? BASELINE : GRID} strokeWidth={1} />
            <text x={PAD.left - 6} y={y(v) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
              {v}
            </text>
          </g>
        ))}
        {weeks.map((w, i) => {
          const cx = PAD.left + slot * i + slot / 2
          const barH = (w.nightmares / max) * plotH
          const top = y(w.nightmares)
          const r = w.nightmares > 0 ? Math.min(4, barH) : 0
          return (
            <g key={w.weekStart}>
              {w.nightmares > 0 && (
                <path
                  d={`M ${cx - barW / 2} ${y(0)}
                      L ${cx - barW / 2} ${top + r}
                      Q ${cx - barW / 2} ${top} ${cx - barW / 2 + r} ${top}
                      L ${cx + barW / 2 - r} ${top}
                      Q ${cx + barW / 2} ${top} ${cx + barW / 2} ${top + r}
                      L ${cx + barW / 2} ${y(0)} Z`}
                  fill={SERIES}
                />
              )}
              <text x={cx} y={H - 8} textAnchor="middle" fontSize={10} fill={MUTED}>
                {w.label}
              </text>
              <rect
                x={PAD.left + slot * i}
                y={PAD.top}
                width={slot}
                height={plotH}
                fill="transparent"
                onMouseEnter={() =>
                  setTip({
                    x: cx,
                    y: top,
                    title: `${w.nightmares} nightmare${w.nightmares === 1 ? '' : 's'}`,
                    sub: `wk of ${w.label} · ${w.nightsLogged} night${w.nightsLogged === 1 ? '' : 's'} logged`,
                  })
                }
              />
            </g>
          )
        })}
      </svg>
      <TipBox tip={tip} />
    </div>
  )
}

export function IntensityLine({ weeks }: { weeks: WeekPoint[] }) {
  const { tip, setTip } = useTip()
  const max = 5
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const slot = plotW / weeks.length
  const x = (i: number) => PAD.left + slot * i + slot / 2
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH

  const pts = weeks
    .map((w, i) => ({ w, i, v: w.avgIntensity }))
    .filter((p): p is { w: WeekPoint; i: number; v: number } => p.v != null)

  // Break the line across gaps (weeks with no nightmares).
  const segments: string[] = []
  let current: string[] = []
  let prev = -2
  for (const p of pts) {
    if (p.i !== prev + 1) {
      if (current.length > 1) segments.push(current.join(' '))
      current = []
    }
    current.push(`${current.length === 0 ? 'M' : 'L'} ${x(p.i)} ${y(p.v)}`)
    prev = p.i
  }
  if (current.length > 1) segments.push(current.join(' '))

  return (
    <div className="chart-card card" onMouseLeave={() => setTip(null)}>
      <div className="chart-title">How hard the nightmares hit</div>
      <div className="chart-sub">Average intensity (1–5) in weeks that had any · intensity often eases before frequency does</div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart of average nightmare intensity per week">
        {[0, 1, 2, 3, 4, 5].map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke={v === 0 ? BASELINE : GRID} strokeWidth={1} />
            <text x={PAD.left - 6} y={y(v) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
              {v}
            </text>
          </g>
        ))}
        {segments.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={SERIES} strokeWidth={2} strokeLinejoin="round" />
        ))}
        {pts.map((p) => (
          <circle key={p.i} cx={x(p.i)} cy={y(p.v)} r={4} fill={SERIES} stroke="#1a1a19" strokeWidth={2} />
        ))}
        {weeks.map((w, i) => (
          <g key={w.weekStart}>
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize={10} fill={MUTED}>
              {w.label}
            </text>
            <rect
              x={PAD.left + slot * i}
              y={PAD.top}
              width={slot}
              height={plotH}
              fill="transparent"
              onMouseEnter={() =>
                setTip(
                  w.avgIntensity != null
                    ? {
                        x: x(i),
                        y: y(w.avgIntensity),
                        title: `Avg intensity ${w.avgIntensity.toFixed(1)} / 5`,
                        sub: `wk of ${w.label}`,
                      }
                    : { x: x(i), y: y(2.5), title: 'No nightmares logged', sub: `wk of ${w.label}` },
                )
              }
            />
          </g>
        ))}
      </svg>
      <TipBox tip={tip} />
    </div>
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
