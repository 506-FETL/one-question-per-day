export interface ProxyStore<T extends object> {
  state: T
  subscribe: (key: keyof T, callback: () => void) => () => void
}
