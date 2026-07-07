import { useState } from 'react'
import { AppShell, SafetyStrip } from '@fable/ui'
import { useStore } from './store'
import { UsScreen } from './screens/Us'
import { LogScreen } from './screens/Log'
import { JournalScreen } from './screens/Journal'
import { OverlapsScreen } from './screens/Overlaps'
import { DigestScreen } from './screens/Digest'

type Tab = 'us' | 'log' | 'journal' | 'overlaps' | 'digest'

const TABS: { id: Tab; label: string; glyph: string }[] = [
  { id: 'us', label: 'Us', glyph: '◑' },
  { id: 'log', label: 'Log', glyph: '✎' },
  { id: 'journal', label: 'Journal', glyph: '☾' },
  { id: 'overlaps', label: 'Overlaps', glyph: '∩' },
  { id: 'digest', label: 'Digest', glyph: '▤' },
]

export default function App() {
  const [store, update] = useStore()
  const [tab, setTab] = useState<Tab>(store.names.a ? 'log' : 'us')

  return (
    <AppShell tabs={TABS} tab={tab} onTab={setTab}>
      {tab === 'us' && <UsScreen store={store} update={update} />}
      {tab === 'log' && <LogScreen store={store} update={update} />}
      {tab === 'journal' && <JournalScreen store={store} />}
      {tab === 'overlaps' && <OverlapsScreen store={store} goToUs={() => setTab('us')} />}
      {tab === 'digest' && <DigestScreen store={store} />}
      <SafetyStrip>
        <p>
          Your dreams stay on this device — nothing is uploaded, and the only copies that exist
          are the codes you choose to send each other.
        </p>
        <p>
          Dreams can stir real things up. If one lands hard, be gentle with each other — and if
          recurring nightmares are wrecking someone's sleep, that's a different job:{' '}
          <a href="../nightmare-reprocessing/" rel="noreferrer">
            Facing
          </a>{' '}
          is built for it.
        </p>
      </SafetyStrip>
    </AppShell>
  )
}
