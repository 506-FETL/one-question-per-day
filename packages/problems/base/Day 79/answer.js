export async function pollPages(request) {
  const values = []
  const seen = new Set()
  let cursor = null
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
