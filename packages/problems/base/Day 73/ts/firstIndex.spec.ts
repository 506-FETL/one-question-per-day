import { expect, it } from 'vitest'
import { firstIndex } from './firstIndex'

it('返回重复段开头，找不到返回 -1', () => {
  expect(firstIndex([2, 3, 3, 3, 8], 3)).toBe(1)
  expect(firstIndex([3, 3], 3)).toBe(0)
  expect(firstIndex([3, 3], 2)).toBe(-1)
})

it('左边界落在未命中值上时返回缺失', () => {
  expect(firstIndex([2, 4, 4, 6], 3)).toBe(-1)
  expect(firstIndex([], 3)).toBe(-1)
})
