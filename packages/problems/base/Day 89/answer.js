export function getPath(source, path, defaultValue) {
  const keys = typeof path === 'string' ? path.replace(/\[(\d+)\]/g, '.$1').replace(/^\./, '').split('.') : path
  let value = source
  for (const key of keys) {
    if (value == null)
      return defaultValue
    value = Reflect.get(new Object(value), key)
  }
  return value === undefined ? defaultValue : value
}
