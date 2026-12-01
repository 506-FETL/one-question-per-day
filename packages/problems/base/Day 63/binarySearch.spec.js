import { expect, it } from 'vitest'
import { binarySearch } from './binarySearch'

it('查找边界值，找不到时返回 -1', () => {
  expect(binarySearch([2, 5, 9, 17], 2)).toBe(0)
  expect(binarySearch([2, 5, 9, 17], 17)).toBe(3)
  expect(binarySearch([2, 5, 9, 17], 8)).toBe(-1)
  expect(binarySearch([], 1)).toBe(-1)
})
