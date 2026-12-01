export function reorder<T>(values: T[], destination: number[]): T[] {
  for (let index = 0; index < values.length; index++) {
    while (destination[index] !== index) {
      const next = destination[index]
      const moved = values[next]
      values[next] = values[index]
      values[index] = moved
      destination[index] = destination[next]
      destination[next] = next
    }
  }
  return values
}
