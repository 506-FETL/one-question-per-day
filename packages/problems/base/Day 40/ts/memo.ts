export function memo<A extends unknown[], R>(fn: (this: unknown, ...args: A) => R, resolver?: (this: unknown, ...args: A) => unknown): (this: unknown, ...args: A) => R {
  throw new Error('待实现')
}
