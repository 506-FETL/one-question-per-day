type Done<T> = (error: unknown, value?: T) => void

type Task<I, O> = (done: Done<O>, input: I) => void

export function race<I, O>(tasks: readonly Task<I, O>[]): (done: Done<O>, initial: I) => void {
  throw new Error('待实现')
}
