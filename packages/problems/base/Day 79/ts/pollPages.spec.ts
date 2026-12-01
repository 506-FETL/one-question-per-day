import { expect, it } from 'vitest'
import { pollPages } from './pollPages'

it('按游标顺序合并分页结果，并检测循环', async () => {
  await expect(pollPages(async cursor => cursor === null
    ? { values: [3, 5], next: 'p2' }
    : { values: [8], next: null })).resolves.toEqual([3, 5, 8])
  await expect(pollPages(async () => ({ values: [], next: 'repeat' })))
    .rejects
    .toThrow('分页游标重复')
})

it('空白中间页继续跟随游标', async () => {
  const seen: (string | null)[] = []
  const values = await pollPages(async (cursor) => {
    seen.push(cursor)
    return cursor === null ? { values: [], next: '尾页' } : { values: [9], next: null }
  })
  expect(values).toEqual([9])
  expect(seen).toEqual([null, '尾页'])
})
