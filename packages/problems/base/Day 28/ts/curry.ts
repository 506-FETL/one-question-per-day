export const placeholder = Symbol('placeholder')

type Curried<T, R> = (...args: (T | typeof placeholder)[]) => R | Curried<T, R>

export function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R> {
  throw new Error('待实现')
}
