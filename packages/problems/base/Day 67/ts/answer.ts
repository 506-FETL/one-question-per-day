export function insertionSort(values: number[]): number[] {
  for (let index = 1; index < values.length; index++) {
    const current = values[index]
    let position = index
    while (position > 0 && values[position - 1] > current) {
      values[position] = values[position - 1]
      position--
    }
    values[position] = current
  }
  return values
}
