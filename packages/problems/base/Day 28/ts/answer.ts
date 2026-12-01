export const placeholder = Symbol('placeholder')

type Curried<T, R> = (...args: (T | typeof placeholder)[]) => R | Curried<T, R>

export function curry<A extends unknown[], R>(fn: (...args: A) => R): Curried<A[number], R> {
  function collect(previous: (A[number] | typeof placeholder)[]): Curried<A[number], R> {
    return function (this: unknown, ...incoming: (A[number] | typeof placeholder)[]) {
      let offset = 0
      const args = previous.map(value =>
        value === placeholder && offset < incoming.length ? incoming[offset++] : value,
      )
      args.push(...incoming.slice(offset))
      const required = args.slice(0, fn.length)
      return required.length === fn.length && !required.includes(placeholder)
        ? Reflect.apply(fn, this, args as A)
        : collect(args)
    }
  }
  return collect([])
}

curry.placeholder = placeholder
