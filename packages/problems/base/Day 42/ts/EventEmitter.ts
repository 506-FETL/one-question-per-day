export class EventEmitter {
  subscribe<A extends unknown[]>(_event: PropertyKey, _callback: (...args: A) => void): { release: () => void } {
    throw new Error('待实现')
  }

  emit(_event: PropertyKey, ..._args: unknown[]): void {
    throw new Error('待实现')
  }
}
