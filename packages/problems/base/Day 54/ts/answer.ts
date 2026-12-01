export function createTimeoutRegistry(host: Pick<typeof globalThis, 'setTimeout' | 'clearTimeout'> = globalThis) {
  const pending = new Set<ReturnType<typeof setTimeout>>()

  return {
    setTimeout<A extends unknown[]>(callback: (...args: A) => void, delay: number, ...args: A) {
      const id = host.setTimeout(() => {
        pending.delete(id)
        callback(...args)
      }, delay)
      pending.add(id)
      return id
    },
    clearTimeout(id: ReturnType<typeof setTimeout>) {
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
