type TimerId = ReturnType<typeof setTimeout>

interface TimeoutRegistry {
  setTimeout: <A extends unknown[]>(callback: (...args: A) => void, delay: number, ...args: A) => TimerId
  clearTimeout: (id: TimerId) => void
  clearAllTimeout: () => void
}

export function createTimeoutRegistry(host: Pick<typeof globalThis, 'setTimeout' | 'clearTimeout'> = globalThis): TimeoutRegistry {
  throw new Error('待实现')
}
