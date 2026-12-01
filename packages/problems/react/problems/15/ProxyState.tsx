import type { ProxyStore } from './types'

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
