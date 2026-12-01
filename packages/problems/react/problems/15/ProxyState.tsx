import type { ProxyStore } from './types'
import { useState } from 'react'

export function createProxyStore<T extends object>(initial: T) {
  return {
    state: { ...initial },
    subscribe(_key: keyof T, _callback: () => void) {
      return () => { /* TODO: 取消对应字段的订阅。 */ }
    },
  } // TODO: 拦截写入并通知对应订阅者。
}

export function useProxyValue<T extends object, K extends keyof T>(store: ProxyStore<T>, key: K) {
  return store.state[key] // TODO: 使用外部状态订阅。
}

interface Fields { count: number, notes: number }

function FieldValue({ store, field, label }: { store: ProxyStore<Fields>, field: keyof Fields, label: string }) {
  const value = useProxyValue(store, field)
  return (
    <div className="field-reading">
      <span>{label}</span>
      <output aria-label={label}>{value}</output>
    </div>
  )
}

export default function ProxyExample() {
  const [store] = useState(() => createProxyStore({ count: 0, notes: 0 }))
  return (
    <section className="exercise-demo">
      <button type="button" onClick={() => store.state.count++}>计数加 1</button>
      <button type="button" onClick={() => store.state.notes++}>修改备注</button>
      <FieldValue store={store} field="count" label="计数" />
      <FieldValue store={store} field="notes" label="备注修订" />
    </section>
  )
}
