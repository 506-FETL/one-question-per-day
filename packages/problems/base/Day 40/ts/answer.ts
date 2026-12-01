type CacheNode<R> = Map<unknown, CacheNode<R> | R>

export function memo<A extends unknown[], R>(fn: (this: unknown, ...args: A) => R, resolver?: (this: unknown, ...args: A) => unknown): (this: unknown, ...args: A) => R {
  const cache: CacheNode<R> = new Map()
  const resultKey = Symbol('result')

  return function (this: unknown, ...args: A) {
    const keys = resolver ? [this, Reflect.apply(resolver, this, args)] : [this, ...args]
    let branch = cache
    for (const key of keys) {
      if (!branch.has(key))
        branch.set(key, new Map())
      branch = branch.get(key) as CacheNode<R>
    }
    if (!branch.has(resultKey))
      branch.set(resultKey, Reflect.apply(fn, this, args))
    return branch.get(resultKey) as R
  }
}
