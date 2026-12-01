export function debounce<A extends unknown[]>(fn: (this: unknown, ...args: A) => void, wait: number) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return function (this: unknown, ...args: A) {
    clearTimeout(timer)
    timer = setTimeout(() => Reflect.apply(fn, this, args), wait)
  }
}
