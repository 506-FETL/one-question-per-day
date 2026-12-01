export function promiseAny<T>(iterable: Iterable<T>): Promise<Awaited<T>> {
  return new Promise((resolve, reject) => {
    const errors: unknown[] = []
    let pending = 1
    let index = 0
    const finish = () => {
      if (--pending === 0)
        reject(new AggregateError(errors, '所有候选项均失败'))
    }
    for (const item of iterable) {
      const position = index++
      pending++
      Promise.resolve(item).then(resolve, (error) => {
        errors[position] = error
        finish()
      })
    }
    finish()
  })
}
