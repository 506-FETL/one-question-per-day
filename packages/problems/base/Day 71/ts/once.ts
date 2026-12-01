export function once<A extends unknown[], R>(
  _fn: (this: unknown, ...args: A) => R,
): (this: unknown, ...args: A) => R {
  throw new Error('待实现')
}
