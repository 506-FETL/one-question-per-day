export function kthLargest(values: readonly number[], k: number): number {
  if (!Number.isInteger(k) || k < 1 || k > values.length)
    throw new RangeError('k 超出有效范围')

  let items = values
  let index = items.length - k
  while (true) {
    const pivot = items[Math.floor(items.length / 2)]
    const lower: number[] = []
    const higher: number[] = []
    let equal = 0
    for (const value of items) {
      if (value < pivot)
        lower.push(value)
      else if (value > pivot)
        higher.push(value)
      else
        equal++
    }
    if (index < lower.length) {
      items = lower
    }
    else if (index < lower.length + equal) {
      return pivot
    }
    else {
      index -= lower.length + equal
      items = higher
    }
  }
}
