export function createTimeoutRegistry(host = globalThis) {
  const pending = new Set()

  return {
    setTimeout(callback, delay, ...args) {
      const id = host.setTimeout(() => {
        pending.delete(id)
        callback(...args)
      }, delay)
      pending.add(id)
      return id
    },
    clearTimeout(id) {
      if (pending.delete(id))
        host.clearTimeout(id)
    },
    clearAllTimeout() {
      for (const id of pending)
        host.clearTimeout(id)
      pending.clear()
    },
  }
}
