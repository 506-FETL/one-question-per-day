export function memo(fn, resolver) {
  const cache = new Map()
  const resultKey = Symbol('result')

  return function (...args) {
    const keys = resolver ? [this, Reflect.apply(resolver, this, args)] : [this, ...args]
    let branch = cache
    for (const key of keys) {
      if (!branch.has(key))
        branch.set(key, new Map())
      branch = branch.get(key)
    }
    if (!branch.has(resultKey))
      branch.set(resultKey, Reflect.apply(fn, this, args))
    return branch.get(resultKey)
  }
}
