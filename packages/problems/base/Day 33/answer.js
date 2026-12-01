export function debounce(fn, wait, { leading = false, trailing = true } = {}) {
  let timer
  return function (...args) {
    const alreadyWaiting = timer !== undefined
    clearTimeout(timer)
    timer = setTimeout(() => {
      timer = undefined
      if (trailing && (!leading || alreadyWaiting))
        Reflect.apply(fn, this, args)
    }, wait)
    if (leading && !alreadyWaiting)
      Reflect.apply(fn, this, args)
  }
}
