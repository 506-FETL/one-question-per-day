interface Page<T> {
  values: readonly T[]
  next: string | null
}

export async function pollPages<T>(request: (cursor: string | null) => Promise<Page<T>>): Promise<T[]> {
  const values: T[] = []
  const seen = new Set<string>()
  let cursor: string | null = null

  do {
    if (cursor !== null) {
      if (seen.has(cursor))
        throw new Error('分页游标重复')
      seen.add(cursor)
    }
    const page = await request(cursor)
    for (const value of page.values)
      values.push(value)
    cursor = page.next
  } while (cursor !== null)

  return values
}
