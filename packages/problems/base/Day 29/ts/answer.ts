type Nested<T> = T | Nested<T>[]

export function flat<T>(array: Nested<T>[], depth = 1): Nested<T>[] {
  const result: Nested<T>[] = []
  function append(values: Nested<T>[], remaining: number) {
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
