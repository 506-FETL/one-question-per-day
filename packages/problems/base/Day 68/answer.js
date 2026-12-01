export function quickSort(values) {
  if (values.length <= 1)
    return [...values]
  const pivot = values[Math.floor(values.length / 2)]
  const lower = []
  const equal = []
  const higher = []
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
