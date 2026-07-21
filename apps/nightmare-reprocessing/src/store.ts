import { createLocalStore } from '@fable/store'
import type { Store } from './types'

export { uid, todayKey } from '@fable/store'

export const useStore = createLocalStore<Store>('nightmare-reprocessing.v1', {
  nightmares: [],
  rewrites: [],
  rehearsals: [],
  checks: [],
  debriefs: [],
  workingNightmareId: null,
  onboardingDismissed: false,
})
