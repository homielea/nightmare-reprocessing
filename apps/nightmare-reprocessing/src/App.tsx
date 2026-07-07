import { useState } from 'react'
import { AppShell } from '@fable/ui'
import { useStore } from './store'
import { NightmaresScreen } from './screens/Nightmares'
import { RewriteScreen } from './screens/Rewrite'
import { TrainScreen } from './screens/Train'
import { MorningScreen } from './screens/Morning'
import { ProgressScreen } from './screens/Progress'
import { AppSafetyStrip } from './components/Safety'

type Tab = 'nightmares' | 'rewrite' | 'train' | 'morning' | 'progress'

const TABS: { id: Tab; label: string; glyph: string }[] = [
  { id: 'nightmares', label: 'Nightmares', glyph: '☾' },
  { id: 'rewrite', label: 'Rewrite', glyph: '✎' },
  { id: 'train', label: 'Train', glyph: '◎' },
  { id: 'morning', label: 'Morning', glyph: '☀' },
  { id: 'progress', label: 'Progress', glyph: '▤' },
]

export default function App() {
  const [store, update] = useStore()
  const [tab, setTab] = useState<Tab>('nightmares')

  return (
    <AppShell tabs={TABS} tab={tab} onTab={setTab}>
      {tab === 'nightmares' && (
        <NightmaresScreen store={store} update={update} goToRewrite={() => setTab('rewrite')} />
      )}
      {tab === 'rewrite' && (
        <RewriteScreen store={store} update={update} goToNightmares={() => setTab('nightmares')} />
      )}
      {tab === 'train' && (
        <TrainScreen store={store} update={update} goToNightmares={() => setTab('nightmares')} />
      )}
      {tab === 'morning' && <MorningScreen store={store} update={update} />}
      {tab === 'progress' && <ProgressScreen store={store} />}
      <AppSafetyStrip />
    </AppShell>
  )
}
