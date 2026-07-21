import { Scale } from '@fable/ui'
import type { Intensity } from '../types'
import { INTENSITY_LABELS } from '../types'

export function IntensityScale(props: {
  value: Intensity | null
  onChange: (v: Intensity) => void
}) {
  return (
    <Scale
      value={props.value}
      onChange={(v) => props.onChange(v as Intensity)}
      ariaLabel="Intensity, 1 to 5"
      describe={(v) =>
        v ? INTENSITY_LABELS[v as Intensity] : '1 — unsettling · 5 — overwhelming'
      }
    />
  )
}
