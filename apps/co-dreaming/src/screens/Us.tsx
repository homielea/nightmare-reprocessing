import { useState } from 'react'
import type { Store } from '../types'
import { decodeShare, encodeShare } from '../store'

export function UsScreen(props: { store: Store; update: (u: (s: Store) => Store) => void }) {
  const { store, update } = props
  const [copied, setCopied] = useState(false)
  const [importResult, setImportResult] = useState<string | null>(null)
  const [showCode, setShowCode] = useState(false)

  const myName = store.names.a
  const partner = store.names.b
  const myDreams = store.dreams.filter((d) => d.personId === 'a')
  const theirDreams = store.dreams.filter((d) => d.personId === 'b')

  const inviteText = `I started a dream journal for the two of us. You write down what you dream, I write down what I dream, and it finds the overlaps — the nights we dream the same thing. Come haunt it with me: ${location.origin}`

  const shareInvite = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: inviteText })
        return
      } catch {
        // fall through to clipboard
      }
    }
    await navigator.clipboard.writeText(inviteText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const myCode = showCode ? encodeShare(myName || 'me', myDreams) : ''

  const importCode = (code: string) => {
    const payload = decodeShare(code)
    if (!payload) {
      setImportResult('That code didn’t take. Ask them to copy it again, whole.')
      return
    }
    update((s) => {
      const known = new Set(s.dreams.map((d) => d.id))
      const incoming = payload.dreams
        .filter((d) => !known.has(d.id))
        .map((d) => ({ ...d, personId: 'b' as const }))
      return {
        ...s,
        names: { ...s.names, b: s.names.b || payload.name },
        dreams: [...s.dreams, ...incoming],
      }
    })
    const count = payload.dreams.length
    setImportResult(`Brought in ${payload.name}'s dreams (${count} total, new ones added). Go look at Overlaps.`)
  }

  return (
    <>
      <h1>Us</h1>
      <p className="lede">
        Two people, two sets of nights, one journal. The app watches for the moments your dreams
        brush against each other.
      </p>

      {!store.onboardingDismissed && (
        <div className="notice">
          <p>
            <strong>How this works.</strong> You each write down your dreams — a sentence is
            enough. Overlap looks across both journals for shared symbols, moods, and timing:
            the week you both dreamed of water, the night you were both lost. Those overlaps are
            the point. They're better out loud, over coffee.
          </p>
          <p style={{ marginBottom: 0 }}>
            <button className="linklike" onClick={() => update((s) => ({ ...s, onboardingDismissed: true }))}>
              Got it
            </button>
          </p>
        </div>
      )}

      <div className="card">
        <h2>You</h2>
        <label className="field">
          <span>Your name (what they'll see on your dreams)</span>
          <input
            type="text"
            value={myName}
            placeholder="e.g. Jo"
            onChange={(e) => update((s) => ({ ...s, names: { ...s.names, a: e.target.value } }))}
          />
        </label>
        <p className="small" style={{ marginBottom: 0 }}>
          {myDreams.length > 0
            ? `${myDreams.length} dream${myDreams.length === 1 ? '' : 's'} logged. It works solo — the overlaps switch on when their side arrives.`
            : 'Start logging tonight — the journal is worth keeping even before they join.'}
        </p>
      </div>

      <div className="card">
        <h2>{partner ? partner : 'Them'}</h2>
        {partner ? (
          <p className="small">
            {theirDreams.length > 0
              ? `${theirDreams.length} of ${partner}'s dreams are here.`
              : `${partner} is set up, but none of their dreams are in yet.`}
          </p>
        ) : (
          <>
            <label className="field">
              <span>Their name</span>
              <input
                type="text"
                placeholder="e.g. Sam"
                onChange={(e) =>
                  update((s) => ({ ...s, names: { ...s.names, b: e.target.value || null } }))
                }
              />
            </label>
            <p className="small">
              Sharing one phone? Just set their name — you can both log on this device. On two
              phones, send the invite and trade codes below.
            </p>
          </>
        )}
        <button className="primary" onClick={shareInvite}>
          {copied ? 'Invite copied' : 'Send the invite'}
        </button>
      </div>

      <div className="card">
        <h2>Trading dreams between phones</h2>
        <p className="small">
          Your dreams live on this device — nothing is uploaded anywhere. To sync, you trade
          codes: send yours, paste theirs. Once a week over breakfast is plenty.
        </p>
        <div className="row" style={{ marginBottom: 10 }}>
          <button onClick={() => setShowCode((v) => !v)}>
            {showCode ? 'Hide my code' : 'Show my code'}
          </button>
          {showCode && (
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(myCode)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              }}
            >
              Copy it
            </button>
          )}
        </div>
        {showCode && <div className="code-box">{myCode}</div>}
        <label className="field" style={{ marginTop: 12 }}>
          <span>Paste their code</span>
          <textarea
            placeholder="It'll look like nonsense. That's correct."
            style={{ minHeight: 70 }}
            onBlur={(e) => {
              if (e.currentTarget.value.trim()) {
                importCode(e.currentTarget.value)
                e.currentTarget.value = ''
              }
            }}
          />
        </label>
        {importResult && <div className="hint">{importResult}</div>}
      </div>
    </>
  )
}
