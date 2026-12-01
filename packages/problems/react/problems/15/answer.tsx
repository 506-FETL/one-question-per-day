import type { ProxyStore } from './types'
import { useCallback, useSyncExternalStore } from 'react'

export function createProxyStore<T extends object>(initial: T) {
  const listeners = new Map<keyof T, Set<() => void>>()
  const state = new Proxy({ ...initial }, {
    set(target, property, value: unknown) {
      const unchanged = Object.is(Reflect.get(target, property), value)
      const updated = Reflect.set(target, property, value)
      if (updated && !unchanged) {
        for (const notify of listeners.get(property as keyof T) ?? [])
          notify()
      }
      return updated
    },
  })
  return {
    state,
    subscribe(key: keyof T, callback: () => void) {
      const set = listeners.get(key) ?? new Set<() => void>()
      listeners.set(key, set)
      set.add(callback)
      return () => {
        set.delete(callback)
      }
    },
  }
}

export function useProxyValue<T extends object, K extends keyof T>(store: ProxyStore<T>, key: K) {
  const subscribe = useCallback((callback: () => void) => store.subscribe(key, callback), [key, store])
  const read = () => store.state[key]
  return useSyncExternalStore(subscribe, read, read)
}

const store = createProxyStore({ count: 0, notes: 0 })

function CountView() {
  return <output>{useProxyValue(store, 'count')}</output>
}

export default function ProxyExample() {
  return (
    <section>
      <button type="button" onClick={() => store.state.count++}>计数加 1</button>
      <button type="button" onClick={() => store.state.notes++}>修改备注</button>
      <CountView />
    </section>
  )
}
