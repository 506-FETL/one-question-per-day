type Nested<T> = T | Nested<T>[]

export function flat<T>(array: Nested<T>[], depth = 1): Nested<T>[] {
  throw new Error('待实现')
}
