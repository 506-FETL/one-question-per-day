export class PriorityQueue<T> {
  #items: T[] = []
  readonly compare: (left: T, right: T) => number

  constructor(compare: (left: T, right: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.#items.length
  }

  peek() {
    return this.#items[0]
  }

  add(value: T) {
    const items = this.#items
    let index = items.push(value) - 1
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)
      if (this.compare(items[parent], value) <= 0)
        break
      items[index] = items[parent]
      index = parent
    }
    items[index] = value
  }

  poll() {
    const items = this.#items
    const root = items.length > 0 ? items[0] : undefined
    const last = items.pop()
    if (!items.length)
      return root

    const replacement = last as T
    let index = 0
    while (2 * index + 1 < items.length) {
      const left = 2 * index + 1
      const right = left + 1
      const child = right < items.length && this.compare(items[right], items[left]) < 0 ? right : left
      if (this.compare(replacement, items[child]) <= 0)
        break
      items[index] = items[child]
      index = child
    }
    items[index] = replacement
    return root
  }
}
