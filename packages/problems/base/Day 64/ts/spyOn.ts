interface Spy {
  calls: unknown[][]
  restore: () => void
}

export function spyOn<T extends object>(_target: T, _key: keyof T): Spy {
  throw new Error('待实现')
}
