import { useMemo, useRef, useState } from 'react'
import { TagInput } from '@fable/ui'
import type { Mood, PersonId, Store } from '../types'
import { MOODS } from '../types'
import { uid, todayKey } from '../store'
import { extractSymbols } from '../lib/symbols'

type SpeechRecognitionLike = {
  lang: string
  interimResults: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

function getRecognizer(): SpeechRecognitionLike | null {
  const w = window as unknown as Record<string, unknown>
  const Ctor = (w.SpeechRecognition ?? w.webkitSpeechRecognition) as
    | (new () => SpeechRecognitionLike)
    | undefined
  return Ctor ? new Ctor() : null
}

export function LogScreen(props: { store: Store; update: (u: (s: Store) => Store) => void }) {
  const { store, update } = props
  const [person, setPerson] = useState<PersonId>('a')
  const [date, setDate] = useState(todayKey())
  const [text, setText] = useState('')
  const [moods, setMoods] = useState<Mood[]>([])
  const [extraSymbols, setExtraSymbols] = useState<string[]>([])
  const [removed, setRemoved] = useState<string[]>([])
  const [listening, setListening] = useState(false)
  const [saved, setSaved] = useState(false)
  const recognizer = useRef<SpeechRecognitionLike | null>(null)

  const detected = useMemo(
    () => extractSymbols(text).filter((s) => !removed.includes(s)),
    [text, removed],
  )
  const symbols = [...detected, ...extraSymbols.filter((s) => !detected.includes(s))]

  const canDictate = typeof window !== 'undefined' && getRecognizer() !== null

  const toggleDictation = () => {
    if (listening) {
      recognizer.current?.stop()
      return
    }
    const rec = getRecognizer()
    if (!rec) return
    recognizer.current = rec
    rec.lang = navigator.language || 'en-US'
    rec.interimResults = false
    rec.onresult = (e) => {
      const chunk = Array.from({ length: e.results.length }, (_, i) => e.results[i][0].transcript).join(' ')
      setText((t) => (t ? t + ' ' : '') + chunk.trim())
    }
    rec.onend = () => setListening(false)
    rec.start()
    setListening(true)
  }

  const names = { a: store.names.a || 'You', b: store.names.b || 'Them' }

  const save = () => {
    if (!text.trim()) return
    update((s) => ({
      ...s,
      dreams: [
        {
          id: uid(),
          personId: person,
          date,
          createdAt: new Date().toISOString(),
          text: text.trim(),
          symbols,
          moods,
        },
        ...s.dreams,
      ],
    }))
    setText('')
    setMoods([])
    setExtraSymbols([])
    setRemoved([])
    setSaved(true)
    setTimeout(() => setSaved(false), 3500)
  }

  return (
    <>
      <h1>Log a dream</h1>
      <p className="lede">
        Before it dissolves. Fragments count — half a sentence of a dream beats a paragraph of
        commentary.
      </p>

      <div className="card">
        <div className="person-toggle" role="radiogroup" aria-label="Whose dream">
          <button
            type="button"
            role="radio"
            aria-checked={person === 'a'}
            className={person === 'a' ? 'on-a' : ''}
            onClick={() => setPerson('a')}
          >
            {names.a}
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={person === 'b'}
            className={person === 'b' ? 'on-b' : ''}
            onClick={() => setPerson('b')}
          >
            {names.b}
          </button>
        </div>

        <label className="field">
          <span>Which night</span>
          <input type="date" value={date} max={todayKey()} onChange={(e) => setDate(e.target.value)} />
        </label>

        <label className="field">
          <span>What happened in there?</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="I was in a house that was also a train, and the sea kept coming in under the doors…"
            style={{ minHeight: 110 }}
          />
        </label>
        {canDictate && (
          <button type="button" onClick={toggleDictation} style={{ marginBottom: 12 }}>
            {listening ? '◼ Stop dictating' : '🎙 Say it instead'}
          </button>
        )}

        {symbols.length > 0 && (
          <div className="field">
            <span className="field-label">Symbols it heard — tap to dismiss a wrong one</span>
            <div className="chips">
              {symbols.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="chip on"
                  onClick={() => {
                    setRemoved((r) => [...r, s])
                    setExtraSymbols((x) => x.filter((v) => v !== s))
                  }}
                >
                  {s} ×
                </button>
              ))}
            </div>
          </div>
        )}
        <TagInput
          label="Add a symbol it missed"
          placeholder="e.g. the lighthouse"
          values={extraSymbols}
          onChange={setExtraSymbols}
        />

        <div className="field">
          <span className="field-label">How it felt</span>
          <div className="chips">
            {MOODS.map((m) => (
              <button
                key={m}
                type="button"
                className={moods.includes(m) ? 'chip on' : 'chip'}
                onClick={() =>
                  setMoods((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))
                }
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <button className="primary" onClick={save} disabled={!text.trim()}>
          Keep this dream
        </button>
        {saved && (
          <div className="hint" style={{ color: 'var(--good)' }}>
            Kept. If {person === 'a' ? names.b : names.a} dreamed anywhere near it, Overlaps will know.
          </div>
        )}
      </div>
    </>
  )
}
