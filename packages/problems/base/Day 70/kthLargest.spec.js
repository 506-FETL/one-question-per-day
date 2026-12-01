import { expect, it } from 'vitest'
import { kthLargest } from './kthLargest'

it('按位置对重复项计数，并验证 k', () => {
  expect(kthLargest([4, 10, 2, 5, 10], 2)).toBe(10)
  expect(kthLargest([4, 10, 2, 5, 10], 3)).toBe(5)
  expect(() => kthLargest([3], 0)).toThrow(RangeError)
})
