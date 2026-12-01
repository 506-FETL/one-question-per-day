interface Listener {
  callback: (...args: unknown[]) => void
}

export class EventEmitter {
  #events = new Map<PropertyKey, Set<Listener>>()

  subscribe<A extends unknown[]>(event: PropertyKey, callback: (...args: A) => void) {
    const listeners = this.#events.get(event) ?? new Set()
    this.#events.set(event, listeners)
    const subscription = { callback: (...args: unknown[]) => callback(...args as A) }
    listeners.add(subscription)

    return {
      release: () => {
        listeners.delete(subscription)
        if (!listeners.size && this.#events.get(event) === listeners)
          this.#events.delete(event)
      },
    }
  }

  emit(event: PropertyKey, ...args: unknown[]) {
    for (const { callback } of [...(this.#events.get(event) ?? [])])
      callback(...args)
  }
}
