export function* range(from, to) {
  for (let value = from; value <= to; value++)
    yield value
}
