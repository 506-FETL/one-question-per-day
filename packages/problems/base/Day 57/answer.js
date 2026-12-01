export function race(tasks) {
  return function (done, initial) {
    let settled = false
    function finish(error, value) {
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
