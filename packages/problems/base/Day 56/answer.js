export function parallel(tasks) {
  return function (done, initial) {
    if (!tasks.length) {
      done(null, [])
      return
    }

    const values = Array.from({ length: tasks.length })
    let remaining = tasks.length
    let settled = false
    tasks.forEach((task, index) => {
      queueMicrotask(() => {
        let called = false
        function finish(error, value) {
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
