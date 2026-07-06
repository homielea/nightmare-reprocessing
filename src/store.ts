import { useEffect, useState } from 'react'
import type { Store } from './types'

const KEY = 'nightmare-reprocessing.v1'

const EMPTY: Store = {
  nightmares: [],
  rewrites: [],
  rehearsals: [],
  checks: [],
  debriefs: [],
  workingNightmareId: null,
  onboardingDismissed: false,
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

export function todayKey(d = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    return { ...EMPTY, ...JSON.parse(raw) }
  } catch {
    return EMPTY
  }
}

export function useStore(): [Store, (updater: (s: Store) => Store) => void] {
  const [store, setStore] = useState<Store>(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store))
    } catch {
      // Storage full or unavailable — keep the session in memory.
    }
  }, [store])
  const update = (updater: (s: Store) => Store) => setStore(updater)
  return [store, update]
}
