import { expect, it } from 'vitest'
import { range } from './range'

it('返回包含两个端点的范围，并支持空结果', () => {
  expect([...range(-1, 2)]).toEqual([-1, 0, 1, 2])
  expect([...range(4, 4)]).toEqual([4])
  expect([...range(4, 2)]).toEqual([])
})

it('大区间可以只取开头的两项', () => {
  const it = range(3, 1_000_000)[Symbol.iterator]()
  expect(it.next().value).toBe(3)
  expect(it.next().value).toBe(4)
})
