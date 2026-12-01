export function shuffle(items, random = Math.random) {
  for (let end = items.length - 1; end > 0; end--) {
    const index = Math.floor(random() * (end + 1))
    const value = items[end]
    items[end] = items[index]
    items[index] = value
  }
  return items
}
