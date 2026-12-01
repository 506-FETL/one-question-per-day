export function debounce(fn, wait) {
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => Reflect.apply(fn, this, args), wait)
  }
}
