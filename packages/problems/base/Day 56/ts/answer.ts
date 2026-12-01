type Done<T> = (error: unknown, value?: T) => void

type Task<I, O> = (done: Done<O>, input: I) => void

export function parallel<I, O>(tasks: readonly Task<I, O>[]): (done: Done<(O | undefined)[]>, initial: I) => void {
  return function (done: Done<(O | undefined)[]>, initial: I) {
    if (!tasks.length) {
      done(null, [])
      return
    }

    const values: (O | undefined)[] = Array.from({ length: tasks.length })
    let remaining = tasks.length
    let settled = false
    tasks.forEach((task, index) => {
      queueMicrotask(() => {
        let called = false
        function finish(error: unknown, value?: O) {
          if (settled || called)
            return
          called = true
          if (error != null) {
            settled = true
            done(error)
            return
          }
          values[index] = value
          if (--remaining === 0) {
            settled = true
            done(null, values)
          }
        }

        try {
          task(finish, initial)
        }
        catch (error) {
          finish(error)
        }
      })
    })
  }
}
