export function lastIndex(values: readonly number[], target: number): number {
  let left = 0
  let right = values.length
  while (left < right) {
    const middle = left + Math.floor((right - left) / 2)
    if (values[middle] <= target)
      left = middle + 1
    else
      right = middle
  }
  return values[left - 1] === target ? left - 1 : -1
}
