export function* range(from: number, to: number): IterableIterator<number> {
  for (let value = from; value <= to; value++)
    yield value
}
