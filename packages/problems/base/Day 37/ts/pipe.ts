export function pipe<T>(...steps: ((value: T) => T)[]): (value: T) => T {
  throw new Error('待实现')
}
