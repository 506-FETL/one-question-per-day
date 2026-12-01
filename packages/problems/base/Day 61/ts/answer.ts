export function promiseRace<T>(iterable: Iterable<T>): Promise<Awaited<T>> {
  return new Promise((resolve, reject) => {
    for (const item of iterable)
      Promise.resolve(item).then(resolve, reject)
  })
}
