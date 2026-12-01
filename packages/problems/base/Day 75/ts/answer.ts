export function findJustSmaller(values: readonly number[], target: number): number | undefined {
  let left = 0
  let right = values.length
  while (left < right) {
    const middle = left + Math.floor((right - left) / 2)
    if (values[middle] < target)
      left = middle + 1
    else
      right = middle
  }
  return left === 0 ? undefined : values[left - 1]
}
