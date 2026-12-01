export function sequence(tasks) {
  return function (done, initial) {
    let index = 0
    function next(error, value) {
      if (error != null || index === tasks.length) {
        done(error, value)
        return
      }

      const task = tasks[index++]
      queueMicrotask(() => {
        let finished = false
        function finish(error, result) {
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
