import { createLocalStore } from '@fable/store'
import type { Dream, Store } from './types'

export { uid, todayKey } from '@fable/store'

export const useStore = createLocalStore<Store>('co-dreaming.v1', {
  names: { a: '', b: null },
  dreams: [],
  onboardingDismissed: false,
})

/** Payload exchanged between the two devices as a paste-able code. */
type SharePayload = {
  v: 1
  name: string
  dreams: Dream[]
}

export function encodeShare(name: string, dreams: Dream[]): string {
  const payload: SharePayload = { v: 1, name, dreams }
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
}

export function decodeShare(code: string): SharePayload | null {
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))))
    if (parsed?.v !== 1 || !Array.isArray(parsed.dreams)) return null
    return parsed as SharePayload
  } catch {
    return null
  }
}
