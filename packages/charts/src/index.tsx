import { useState } from 'react'

const W = 480
const H = 190
const PAD = { top: 16, right: 12, bottom: 26, left: 30 }

/** Categorical slots 1 and 2 (dark-surface steps), assigned in fixed order. */
export const SERIES = ['#3987e5', '#199e70'] as const
const GRID = '#2c2c2a'
const BASELINE = '#383835'
const MUTED = '#898781'
const SURFACE = '#1a1a19'

export type ChartPoint = {
  label: string
  value: number | null
  tipTitle: string
  tipSub?: string
}

type Tip = { x: number; y: number; title: string; sub?: string } | null

function useTip() {
  const [tip, setTip] = useState<Tip>(null)
  return { tip, setTip }
}

function TipBox({ tip }: { tip: Tip }) {
  if (!tip) return null
  return (
    <div className="tooltip" style={{ left: `${(tip.x / W) * 100}%`, top: `${(tip.y / H) * 100}%` }}>
      <div>{tip.title}</div>
      {tip.sub && <div className="sub">{tip.sub}</div>}
    </div>
  )
}

/** Integer axis for counts: step 1, 2, … so ticks never go fractional. */
function niceMax(n: number): number {
  const step = Math.max(1, Math.ceil(n / 4))
  return step * 4
}

function ticksOf(max: number): number[] {
  const step = max / 4
  const out: number[] = []
  for (let v = 0; v <= max; v += step) out.push(v)
  return out
}

function Frame(props: { max: number; ticks?: number[]; y: (v: number) => number }) {
  const ticks = props.ticks ?? ticksOf(props.max)
  return (
    <>
      {ticks.map((v) => (
        <g key={v}>
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={props.y(v)}
            y2={props.y(v)}
            stroke={v === 0 ? BASELINE : GRID}
            strokeWidth={1}
          />
          <text x={PAD.left - 6} y={props.y(v) + 3.5} textAnchor="end" fontSize={10} fill={MUTED}>
            {v}
          </text>
        </g>
      ))}
    </>
  )
}

/** A bar anchored to the baseline with a 4px-rounded data end. */
function RoundedBar(props: { cx: number; w: number; y0: number; y1: number; fill: string }) {
  const { cx, w, y0, y1, fill } = props
  const h = y0 - y1
  if (h <= 0) return null
  const r = Math.min(4, h)
  return (
    <path
      d={`M ${cx - w / 2} ${y0}
          L ${cx - w / 2} ${y1 + r}
          Q ${cx - w / 2} ${y1} ${cx - w / 2 + r} ${y1}
          L ${cx + w / 2 - r} ${y1}
          Q ${cx + w / 2} ${y1} ${cx + w / 2} ${y1 + r}
          L ${cx + w / 2} ${y0} Z`}
      fill={fill}
    />
  )
}

export function BarChart(props: { title: string; sub?: string; ariaLabel: string; points: ChartPoint[] }) {
  const { tip, setTip } = useTip()
  const points = props.points
  const max = niceMax(Math.max(1, ...points.map((p) => p.value ?? 0)))
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const slot = plotW / points.length
  const barW = Math.min(22, slot * 0.5)
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH

  return (
    <div className="chart-card card" onMouseLeave={() => setTip(null)}>
      <div className="chart-title">{props.title}</div>
      {props.sub && <div className="chart-sub">{props.sub}</div>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={props.ariaLabel}>
        <Frame max={max} y={y} />
        {points.map((p, i) => {
          const cx = PAD.left + slot * i + slot / 2
          const v = p.value ?? 0
          return (
            <g key={i}>
              <RoundedBar cx={cx} w={barW} y0={y(0)} y1={y(v)} fill={SERIES[0]} />
              <text x={cx} y={H - 8} textAnchor="middle" fontSize={10} fill={MUTED}>
                {p.label}
              </text>
              <rect
                x={PAD.left + slot * i}
                y={PAD.top}
                width={slot}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setTip({ x: cx, y: y(v), title: p.tipTitle, sub: p.tipSub })}
              />
            </g>
          )
        })}
      </svg>
      <TipBox tip={tip} />
    </div>
  )
}

export function LineChart(props: {
  title: string
  sub?: string
  ariaLabel: string
  points: ChartPoint[]
  /** Fixed y max (e.g. a 1–5 scale). */
  yMax: number
}) {
  const { tip, setTip } = useTip()
  const points = props.points
  const max = props.yMax
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const slot = plotW / points.length
  const x = (i: number) => PAD.left + slot * i + slot / 2
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH

  const pts = points
    .map((p, i) => ({ p, i, v: p.value }))
    .filter((q): q is { p: ChartPoint; i: number; v: number } => q.v != null)

  // Break the line across gaps (points with no value).
  const segments: string[] = []
  let current: string[] = []
  let prev = -2
  for (const q of pts) {
    if (q.i !== prev + 1) {
      if (current.length > 1) segments.push(current.join(' '))
      current = []
    }
    current.push(`${current.length === 0 ? 'M' : 'L'} ${x(q.i)} ${y(q.v)}`)
    prev = q.i
  }
  if (current.length > 1) segments.push(current.join(' '))

  const intTicks = Array.from({ length: max + 1 }, (_, i) => i)

  return (
    <div className="chart-card card" onMouseLeave={() => setTip(null)}>
      <div className="chart-title">{props.title}</div>
      {props.sub && <div className="chart-sub">{props.sub}</div>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={props.ariaLabel}>
        <Frame max={max} ticks={max <= 6 ? intTicks : undefined} y={y} />
        {segments.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={SERIES[0]} strokeWidth={2} strokeLinejoin="round" />
        ))}
        {pts.map((q) => (
          <circle key={q.i} cx={x(q.i)} cy={y(q.v)} r={4} fill={SERIES[0]} stroke={SURFACE} strokeWidth={2} />
        ))}
        {points.map((p, i) => (
          <g key={i}>
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize={10} fill={MUTED}>
              {p.label}
            </text>
            <rect
              x={PAD.left + slot * i}
              y={PAD.top}
              width={slot}
              height={plotH}
              fill="transparent"
              onMouseEnter={() =>
                setTip({ x: x(i), y: y(p.value ?? max / 2), title: p.tipTitle, sub: p.tipSub })
              }
            />
          </g>
        ))}
      </svg>
      <TipBox tip={tip} />
    </div>
  )
}

export type GroupPoint = {
  label: string
  /** One value per series, in SERIES order. */
  values: [number, number]
  tipTitle: string
  tipSub?: string
}

export function GroupedBarChart(props: {
  title: string
  sub?: string
  ariaLabel: string
  seriesNames: [string, string]
  groups: GroupPoint[]
}) {
  const { tip, setTip } = useTip()
  const groups = props.groups
  const max = niceMax(Math.max(1, ...groups.flatMap((g) => g.values)))
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const slot = plotW / groups.length
  const barW = Math.min(14, slot * 0.28)
  const y = (v: number) => PAD.top + plotH - (v / max) * plotH

  return (
    <div className="chart-card card" onMouseLeave={() => setTip(null)}>
      <div className="chart-title">{props.title}</div>
      {props.sub && <div className="chart-sub">{props.sub}</div>}
      <div className="legend">
        {props.seriesNames.map((name, i) => (
          <span key={name} className="legend-item">
            <span className="swatch" style={{ background: SERIES[i] }} aria-hidden />
            {name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={props.ariaLabel}>
        <Frame max={max} y={y} />
        {groups.map((g, i) => {
          const c = PAD.left + slot * i + slot / 2
          // 2px surface gap between adjacent bars in a group
          const offsets = [-(barW / 2 + 1), barW / 2 + 1]
          return (
            <g key={i}>
              {g.values.map((v, s) => (
                <RoundedBar key={s} cx={c + offsets[s]} w={barW} y0={y(0)} y1={y(v)} fill={SERIES[s]} />
              ))}
              <text x={c} y={H - 8} textAnchor="middle" fontSize={10} fill={MUTED}>
                {g.label}
              </text>
              <rect
                x={PAD.left + slot * i}
                y={PAD.top}
                width={slot}
                height={plotH}
                fill="transparent"
                onMouseEnter={() =>
                  setTip({ x: c, y: y(Math.max(...g.values)), title: g.tipTitle, sub: g.tipSub })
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
