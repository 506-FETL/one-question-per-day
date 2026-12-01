type Curried<T, R> = (...args: T[]) => R | Curried<T, R>

export function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R> {
  function collect(args: A[number][]): Curried<A[number], R> {
    return function (this: unknown, ...next: A[number][]) {
      const all = [...args, ...next]
      return all.length >= fn.length ? Reflect.apply(fn, this, all as A) : collect(all)
    }
  }
  return collect([])
}
