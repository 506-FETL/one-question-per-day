export function allSettled(iterable) {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable)
    Promise.all(items.map(item => Promise.resolve(item).then(
      value => ({ status: 'fulfilled', value }),
      reason => ({ status: 'rejected', reason }),
    ))).then(resolve, reject)
  })
}
