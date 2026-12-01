export function excludeItems(items, excludes) {
  const blocked = new Map()
  for (const { k, v } of excludes) {
    const values = blocked.get(k) ?? new Set()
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
