type Thunk<T> = (done: (error: unknown, result?: T | Thunk<T>) => void) => void

export function flattenThunk<T>(start: Thunk<T>) {
  return function (done: (error: unknown, value?: T) => void) {
    function run(task: Thunk<T>) {
      queueMicrotask(() => {
        let called = false
        function finish(error: unknown, result?: T | Thunk<T>) {
          if (called)
            return
          called = true
          if (error != null)
            done(error)
          else if (typeof result === 'function')
            run(result as Thunk<T>)
          else
            done(null, result)
        }

        try {
          task(finish)
        }
        catch (error) {
          finish(error)
        }
      })
    }
    run(start)
  }
}
