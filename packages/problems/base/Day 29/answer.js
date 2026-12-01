export function flat(array, depth = 1) {
  const result = []
  function append(values, remaining) {
    for (let index = 0; index < values.length; index++) {
      if (!(index in values))
        continue

      const value = values[index]
      if (remaining > 0 && Array.isArray(value))
        append(value, remaining - 1)
      else
        result.push(value)
    }
  }
  append(array, Math.max(0, Math.trunc(depth) || 0))
  return result
}
