type Done<T> = (error: unknown, value?: T) => void

type Task<I, O> = (done: Done<O>, input: I) => void

export function race<I, O>(tasks: readonly Task<I, O>[]): (done: Done<O>, initial: I) => void {
  return function (done: Done<O>, initial: I) {
    let settled = false
    function finish(error: unknown, value?: O) {
      if (!settled) {
        settled = true
        done(error, value)
      }
    }
    for (const task of tasks) {
      queueMicrotask(() => {
        try {
          task(finish, initial)
        }
        catch (error) {
          finish(error)
        }
      })
    }
  }
}
