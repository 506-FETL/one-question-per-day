export function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, { leading = true, trailing = true }: { leading?: boolean, trailing?: boolean } = {}) {
  let timer: ReturnType<typeof setTimeout> | undefined
  let pending: [unknown, A] | undefined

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

  return function (this: unknown, ...args: A) {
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
