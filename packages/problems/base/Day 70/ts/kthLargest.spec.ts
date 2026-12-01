import { expect, it } from 'vitest'
import { kthLargest } from './kthLargest'

it('按位置对重复项计数，并验证 k', () => {
  expect(kthLargest([4, 10, 2, 5, 10], 2)).toBe(10)
  expect(kthLargest([4, 10, 2, 5, 10], 3)).toBe(5)
  expect(() => kthLargest([3], 0)).toThrow(RangeError)
})

it('最大和最小名次不改动输入', () => {
  const values = [4, 1, 8]
  expect(kthLargest(values, 1)).toBe(8)
  expect(kthLargest(values, 3)).toBe(1)
  expect(() => kthLargest(values, 1.5)).toThrow(RangeError)
  expect(values).toEqual([4, 1, 8])
})
