type Done<T> = (error: unknown, value?: T) => void

type Task<T> = (done: Done<T>, input?: T) => void

export function sequence<T>(tasks: readonly Task<T>[]): (done: Done<T>, initial: T) => void {
  return function (done: Done<T>, initial: T) {
    let index = 0
    function next(error: unknown, value?: T) {
      if (error != null || index === tasks.length) {
        done(error, value)
        return
      }

      const task = tasks[index++]
      queueMicrotask(() => {
        let finished = false
        function finish(error: unknown, result?: T) {
          if (!finished) {
            finished = true
            next(error, result)
          }
        }
        try {
          task(finish, value)
        }
        catch (error) {
          finish(error)
        }
      })
    }
    next(null, initial)
  }
}
