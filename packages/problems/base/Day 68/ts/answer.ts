export function quickSort(values: readonly number[]): number[] {
  if (values.length <= 1)
    return [...values]

  const pivot = values[Math.floor(values.length / 2)]
  const lower: number[] = []
  const equal: number[] = []
  const higher: number[] = []
  for (const value of values) {
    if (value < pivot)
      lower.push(value)
    else if (value > pivot)
      higher.push(value)
    else
      equal.push(value)
  }
  return [...quickSort(lower), ...equal, ...quickSort(higher)]
}
