export function promiseAll<T>(iterable: Iterable<T>): Promise<Awaited<T>[]> {
  return new Promise((resolve, reject) => {
    const values: Awaited<T>[] = []
    let index = 0
    let pending = 1
    for (const item of iterable) {
      const position = index++
      pending++
      Promise.resolve(item).then((value) => {
        values[position] = value
        if (--pending === 0)
          resolve(values)
      }, reject)
    }
    if (--pending === 0)
      resolve(values)
  })
}
