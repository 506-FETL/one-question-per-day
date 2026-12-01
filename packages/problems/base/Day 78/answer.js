export function flattenThunk(start) {
  return function (done) {
    function run(task) {
      queueMicrotask(() => {
        let called = false
        function finish(error, result) {
          if (called)
            return
          called = true
          if (error != null)
            done(error)
          else if (typeof result === 'function')
            run(result)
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
