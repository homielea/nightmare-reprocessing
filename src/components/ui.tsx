import type { Intensity } from '../types'
import { INTENSITY_LABELS } from '../types'

export function IntensityScale(props: {
  value: Intensity | null
  onChange: (v: Intensity) => void
}) {
  return (
    <div>
      <div className="scale" role="radiogroup" aria-label="Intensity, 1 to 5">
        {([1, 2, 3, 4, 5] as Intensity[]).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={props.value === n}
            className={props.value === n ? 'on' : ''}
            onClick={() => props.onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="hint">
        {props.value ? INTENSITY_LABELS[props.value] : '1 — unsettling · 5 — overwhelming'}
      </div>
    </div>
  )
}

export function YesNo(props: {
  value: boolean | null
  onChange: (v: boolean) => void
  yes?: string
  no?: string
}) {
  return (
    <div className="choice">
      <button
        type="button"
        className={props.value === true ? 'on' : ''}
        onClick={() => props.onChange(true)}
      >
        {props.yes ?? 'Yes'}
      </button>
      <button
        type="button"
        className={props.value === false ? 'on' : ''}
        onClick={() => props.onChange(false)}
      >
        {props.no ?? 'No'}
      </button>
    </div>
  )
}

export function TagInput(props: {
  label: string
  hint?: string
  placeholder: string
  values: string[]
  onChange: (values: string[]) => void
  suggestions?: string[]
}) {
  const add = (raw: string) => {
    const v = raw.trim()
    if (!v || props.values.includes(v)) return
    props.onChange([...props.values, v])
  }
  return (
    <div className="field">
      <span className="field-label">{props.label}</span>
      <div className="chips" style={{ marginBottom: props.values.length ? 8 : 0 }}>
        {props.values.map((v) => (
          <button
            key={v}
            type="button"
            className="chip on"
            title="Remove"
            onClick={() => props.onChange(props.values.filter((x) => x !== v))}
          >
            {v} ×
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder={props.placeholder}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            add(e.currentTarget.value)
            e.currentTarget.value = ''
          }
        }}
        onBlur={(e) => {
          add(e.currentTarget.value)
          e.currentTarget.value = ''
        }}
      />
      {props.suggestions && props.suggestions.length > 0 && (
        <div className="chips" style={{ marginTop: 8 }}>
          {props.suggestions
            .filter((s) => !props.values.includes(s))
            .map((s) => (
              <button key={s} type="button" className="chip" onClick={() => add(s)}>
                + {s}
              </button>
            ))}
        </div>
      )}
      {props.hint && <div className="hint">{props.hint}</div>}
    </div>
  )
}
