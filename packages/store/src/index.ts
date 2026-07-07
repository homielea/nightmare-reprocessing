import { useEffect, useState } from 'react'

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

/** Local date key, YYYY-MM-DD. */
export function todayKey(d = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/**
 * A localStorage-backed store hook factory. Each app calls this once with its
 * own key and empty-state shape; unknown fields from older versions are kept
 * by shallow-merging over the empty state.
 */
export function createLocalStore<T extends object>(key: string, empty: T) {
  const load = (): T => {
    try {
      const raw = localStorage.getItem(key)
      if (!raw) return empty
      return { ...empty, ...JSON.parse(raw) }
    } catch {
      return empty
    }
  }
  return function useStore(): [T, (updater: (s: T) => T) => void] {
    const [store, setStore] = useState<T>(load)
    useEffect(() => {
      try {
        localStorage.setItem(key, JSON.stringify(store))
      } catch {
        // Storage full or unavailable — keep the session in memory.
      }
    }, [store])
    return [store, (updater) => setStore(updater)]
  }
}
