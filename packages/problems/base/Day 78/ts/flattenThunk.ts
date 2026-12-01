type Thunk<T> = (done: (error: unknown, result?: T | Thunk<T>) => void) => void

export function flattenThunk<T>(_start: Thunk<T>): (done: (error: unknown, value?: T) => void) => void {
  throw new Error('待实现')
}
