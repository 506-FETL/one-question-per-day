export function assign(target, ...sources) {
  if (target == null)
    throw new TypeError('目标不能为空')
  const result = new Object(target)
  for (const source of sources) {
    if (source == null)
      continue
    const object = new Object(source)
    for (const key of Reflect.ownKeys(object)) {
      if (Object.prototype.propertyIsEnumerable.call(object, key))
        result[key] = object[key]
    }
  }
  return result
}
