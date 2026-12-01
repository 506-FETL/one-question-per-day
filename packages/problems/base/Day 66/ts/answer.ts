export function bubbleSort(values: number[]): number[] {
  for (let end = values.length - 1; end > 0; end--) {
    let swapped = false
    for (let index = 0; index < end; index++) {
      if (values[index] > values[index + 1]) {
        const current = values[index]
        values[index] = values[index + 1]
        values[index + 1] = current
        swapped = true
      }
    }
    if (!swapped)
      break
  }
  return values
}
