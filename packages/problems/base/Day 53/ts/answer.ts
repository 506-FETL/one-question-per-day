export function completeAssign<T extends object>(target: T, ...sources: unknown[]): T {
  if (target == null)
    throw new TypeError('目标不能为空')

  const result = new Object(target) as T
  for (const source of sources) {
    if (source == null)
      continue
    const object = new Object(source)
    for (const key of Reflect.ownKeys(object)) {
      const descriptor = Object.getOwnPropertyDescriptor(object, key)
      if (descriptor?.enumerable)
        Object.defineProperty(result, key, descriptor)
    }
  }
  return result
}
