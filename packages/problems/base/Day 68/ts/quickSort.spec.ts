import { expect, it } from 'vitest'
import { quickSort } from './quickSort'

it('使用独立结果并终止全相等的输入', () => {
  const values = [9, 1, 4, 4, 3]
  expect(quickSort(values)).toEqual([1, 3, 4, 4, 9])
  expect(values).toEqual([9, 1, 4, 4, 3])
  expect(quickSort([2, 2, 2])).toEqual([2, 2, 2])
})

it('单项输入同样返回新数组', () => {
  const values = [4]
  const sorted = quickSort(values)
  expect(sorted).toEqual([4])
  expect(sorted).not.toBe(values)
})
