interface Exclusion<T> {
  k: keyof T
  v: T[keyof T]
}

export function excludeItems<T extends object>(items: readonly T[], excludes: readonly Exclusion<T>[]): T[] {
  const blocked = new Map<keyof T, Set<T[keyof T]>>()
  for (const { k, v } of excludes) {
    const values = blocked.get(k) ?? new Set<T[keyof T]>()
    values.add(v)
    blocked.set(k, values)
  }
  return items.filter((item) => {
    for (const [key, values] of blocked) {
      if (values.has(item[key]))
        return false
    }
    return true
  })
}
