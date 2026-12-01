export function throttle(fn, wait, { leading = true, trailing = true } = {}) {
  let timer
  let pending

  function start() {
    timer = setTimeout(() => {
      timer = undefined
      if (pending) {
        const [receiver, args] = pending
        pending = undefined
        start()
        Reflect.apply(fn, receiver, args)
      }
    }, wait)
  }

  return function (...args) {
    if (!leading && !trailing)
      return
    if (timer !== undefined) {
      if (trailing)
        pending = [this, args]
      return
    }
    start()
    if (leading)
      Reflect.apply(fn, this, args)
    else
      pending = [this, args]
  }
}
