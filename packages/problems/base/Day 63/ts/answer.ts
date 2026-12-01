export function binarySearch(values: readonly number[], target: number): number {
  let low = 0
  let high = values.length - 1
  while (low <= high) {
    const middle = low + Math.floor((high - low) / 2)
    if (values[middle] === target)
      return middle
    if (values[middle] < target)
      low = middle + 1
    else
      high = middle - 1
  }
  return -1
}
