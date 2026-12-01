export function selectionSort(values: number[]): number[] {
  for (let position = 0; position < values.length - 1; position++) {
    let smallest = position
    for (let index = position + 1; index < values.length; index++) {
      if (values[index] < values[smallest])
        smallest = index
    }
    if (smallest !== position) {
      const current = values[position]
      values[position] = values[smallest]
      values[smallest] = current
    }
  }
  return values
}
