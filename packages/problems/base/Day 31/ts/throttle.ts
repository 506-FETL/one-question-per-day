export function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, options: { leading?: boolean, trailing?: boolean } = {}): (this: unknown, ...args: A) => void {
  throw new Error('待实现')
}
