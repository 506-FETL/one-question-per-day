export function debounce<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number, { leading = false, trailing = true }: { leading?: boolean, trailing?: boolean } = {}) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return function (this: unknown, ...args: A) {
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
