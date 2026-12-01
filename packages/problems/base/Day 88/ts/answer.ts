export function mergeSorted(left: readonly number[], right: readonly number[]): number[] {
  const values: number[] = []
  let i = 0
  let j = 0
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j])
      values.push(left[i++])
    else
      values.push(right[j++])
  }
  return values.concat(left.slice(i), right.slice(j))
}
