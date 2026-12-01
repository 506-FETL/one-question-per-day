export class EventEmitter {
  #events = new Map()

  subscribe(event, callback) {
    const listeners = this.#events.get(event) ?? new Set()
    this.#events.set(event, listeners)
    const subscription = { callback }
    listeners.add(subscription)

    return {
      release: () => {
        listeners.delete(subscription)
        if (!listeners.size && this.#events.get(event) === listeners)
          this.#events.delete(event)
      },
    }
  }

  emit(event, ...args) {
    for (const { callback } of [...(this.#events.get(event) ?? [])])
      callback(...args)
  }
}
