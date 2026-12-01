import { expect, it } from 'vitest'
import { lastIndex } from './lastIndex'

it('返回重复段结尾，并处理空数组', () => {
  expect(lastIndex([0, 2, 2, 2, 7], 2)).toBe(3)
  expect(lastIndex([2, 2], 2)).toBe(1)
  expect(lastIndex([], 2)).toBe(-1)
})

it('重复区间延伸至数组末尾', () => {
  expect(lastIndex([1, 4, 4, 4], 4)).toBe(3)
  expect(lastIndex([1, 4, 4, 4], 5)).toBe(-1)
})
