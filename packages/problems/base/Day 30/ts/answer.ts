export function throttle<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number) {
  let timer: ReturnType<typeof setTimeout> | undefined
  let trailing: [unknown, A] | undefined

  function finish() {
    timer = undefined
    if (trailing) {
      const [receiver, args] = trailing
      trailing = undefined
      invoke(receiver, args)
    }
  }

  function invoke(receiver: unknown, args: A) {
    timer = setTimeout(finish, wait)
    Reflect.apply(fn, receiver, args)
  }

  return function (this: unknown, ...args: A) {
    if (timer !== undefined)
      trailing = [this, args]
    else
      invoke(this, args)
  }
}
