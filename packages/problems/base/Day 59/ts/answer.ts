export function allSettled<T>(iterable: Iterable<T>): Promise<PromiseSettledResult<Awaited<T>>[]> {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable)
    Promise.all(items.map(item => Promise.resolve(item).then(
      value => ({ status: 'fulfilled', value } as const),
      reason => ({ status: 'rejected', reason } as const),
    ))).then(resolve, reject)
  })
}
