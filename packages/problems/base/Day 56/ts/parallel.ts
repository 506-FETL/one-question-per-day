type Done<T> = (error: unknown, value?: T) => void

type Task<I, O> = (done: Done<O>, input: I) => void

export function parallel<I, O>(tasks: readonly Task<I, O>[]): (done: Done<(O | undefined)[]>, initial: I) => void {
  throw new Error('待实现')
}
