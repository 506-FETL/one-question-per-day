export const placeholder = Symbol('placeholder')

export function curry(fn) {
  function collect(previous) {
    return function (...incoming) {
      let offset = 0
      const args = previous.map(value =>
        value === placeholder && offset < incoming.length ? incoming[offset++] : value,
      )
      args.push(...incoming.slice(offset))
      const required = args.slice(0, fn.length)
      return required.length === fn.length && !required.includes(placeholder)
        ? Reflect.apply(fn, this, args)
        : collect(args)
    }
  }
  return collect([])
}

curry.placeholder = placeholder
