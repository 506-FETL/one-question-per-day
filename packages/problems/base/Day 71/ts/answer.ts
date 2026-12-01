export function once<A extends unknown[], R>(
  fn: (this: unknown, ...args: A) => R,
): (this: unknown, ...args: A) => R {
  let result: { value: R } | undefined
  return function (this: unknown, ...args: A) {
    if (!result)
      result = { value: Reflect.apply(fn, this, args) }
    return result.value
  }
}
