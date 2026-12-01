export function curry(fn) {
  function collect(args) {
    return function (...next) {
      const all = [...args, ...next]
      return all.length >= fn.length ? Reflect.apply(fn, this, all) : collect(all)
    }
  }
  return collect([])
}
