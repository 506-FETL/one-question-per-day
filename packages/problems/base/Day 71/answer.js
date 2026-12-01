export function once(fn) {
  let result
  return function (...args) {
    if (!result)
      result = { value: Reflect.apply(fn, this, args) }
    return result.value
  }
}
