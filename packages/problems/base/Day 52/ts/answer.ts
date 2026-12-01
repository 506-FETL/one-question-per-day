export function assign<T extends object>(target: T, ...sources: unknown[]): T {
  if (target == null)
    throw new TypeError('目标不能为空')
  const result = new Object(target) as T & Record<PropertyKey, unknown>
  for (const source of sources) {
    if (source == null)
      continue
    const object = new Object(source)
    for (const key of Reflect.ownKeys(object)) {
      if (Object.prototype.propertyIsEnumerable.call(object, key))
        (result as Record<PropertyKey, unknown>)[key] = Reflect.get(object, key)
    }
  }
  return result
}
