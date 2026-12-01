export function throttle(fn, wait) {
  let timer
  let trailing

  function finish() {
    timer = undefined
    if (trailing) {
      const [receiver, args] = trailing
      trailing = undefined
      invoke(receiver, args)
    }
  }

  function invoke(receiver, args) {
    timer = setTimeout(finish, wait)
    Reflect.apply(fn, receiver, args)
  }

  return function (...args) {
    if (timer !== undefined)
      trailing = [this, args]
    else
      invoke(this, args)
  }
}
