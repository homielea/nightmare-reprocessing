import type { ReactNode } from 'react'

/** A 1..max rating scale rendered as a button row. */
export function Scale(props: {
  value: number | null
  onChange: (v: number) => void
  max?: number
  ariaLabel: string
  /** Hint line under the scale: label for the current value, or idle copy. */
  describe: (value: number | null) => string
}) {
  const max = props.max ?? 5
  const values = Array.from({ length: max }, (_, i) => i + 1)
  return (
    <div>
      <div className="scale" role="radiogroup" aria-label={props.ariaLabel}>
        {values.map((n) => (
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
      <div className="hint">{props.describe(props.value)}</div>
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

/** Per-app footer for disclaimers, privacy notes, or crisis resources. */
export function SafetyStrip({ children }: { children: ReactNode }) {
  return <footer className="safety">{children}</footer>
}

export type TabDef<T extends string> = { id: T; label: string; glyph: string }

/** Screen container + fixed bottom tab navigation shared by every micro app. */
export function AppShell<T extends string>(props: {
  tabs: TabDef<T>[]
  tab: T
  onTab: (t: T) => void
  children: ReactNode
}) {
  return (
    <>
      <main>{props.children}</main>
      <nav className="tabs" aria-label="Main">
        {props.tabs.map((t) => (
          <button
            key={t.id}
            className={props.tab === t.id ? 'on' : ''}
            aria-current={props.tab === t.id ? 'page' : undefined}
            onClick={() => props.onTab(t.id)}
          >
            <span className="glyph" aria-hidden>
              {t.glyph}
            </span>
            {t.label}
          </button>
        ))}
      </nav>
    </>
  )
}
