export function getPath(source: unknown, path: string | readonly PropertyKey[], defaultValue?: unknown): unknown {
  const keys = typeof path === 'string' ? path.replace(/\[(\d+)\]/g, '.$1').replace(/^\./, '').split('.') : path
  let value = source
  for (const key of keys) {
    if (value == null)
      return defaultValue
    value = Reflect.get(new Object(value), key)
  }
  return value === undefined ? defaultValue : value
}
