export function deepEqual(left: unknown, right: unknown): boolean {
  const pairs = new WeakMap<object, WeakSet<object>>()
  function equal(a: unknown, b: unknown): boolean {
    if (Object.is(a, b))
      return true
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object')
      return false
    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b))
      return false
    if (a instanceof Date && b instanceof Date)
      return Object.is(a.getTime(), b.getTime())
    if (a instanceof RegExp && b instanceof RegExp)
      return a.source === b.source && a.flags === b.flags
    if (Array.isArray(a) && Array.isArray(b) && a.length !== b.length)
      return false
    const tag = Object.prototype.toString.call(a)
    if (tag !== '[object Object]' && tag !== '[object Array]')
      return false

    const matches = pairs.get(a) ?? new WeakSet<object>()
    if (matches.has(b))
      return true
    matches.add(b)
    pairs.set(a, matches)

    const keys = (value: object) => Reflect.ownKeys(value)
      .filter(key => Object.prototype.propertyIsEnumerable.call(value, key))
    const leftKeys = keys(a)
    const rightKeys = new Set(keys(b))
    return leftKeys.length === rightKeys.size
      && leftKeys.every(key => rightKeys.has(key) && equal(Reflect.get(a, key), Reflect.get(b, key)))
  }
  return equal(left, right)
}
