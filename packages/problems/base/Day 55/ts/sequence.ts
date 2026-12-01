type Done<T> = (error: unknown, value?: T) => void

type Task<T> = (done: Done<T>, input?: T) => void

export function sequence<T>(tasks: readonly Task<T>[]): (done: Done<T>, initial: T) => void {
  throw new Error('待实现')
}
