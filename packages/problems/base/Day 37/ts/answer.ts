export function pipe<T>(...steps: ((value: T) => T)[]): (value: T) => T {
  return input => steps.reduce((value, step) => step(value), input)
}
