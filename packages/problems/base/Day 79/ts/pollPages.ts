interface Page<T> {
  values: readonly T[]
  next: string | null
}

export async function pollPages<T>(_request: (cursor: string | null) => Promise<Page<T>>): Promise<T[]> {
  throw new Error('待实现')
}
