import { expect, it } from 'vitest'
import { bubbleSort } from './bubbleSort'

it('原地处理负数和重复值', () => {
  const values = [4, 2, 2, -1]
  expect(bubbleSort(values)).toBe(values)
  expect(values).toEqual([-1, 2, 2, 4])
  expect(bubbleSort([])).toEqual([])
})

it('已经有序的数据按原引用返回', () => {
  const sorted = [-1, 0, 0, 3]
  expect(bubbleSort(sorted)).toBe(sorted)
  expect(sorted).toEqual([-1, 0, 0, 3])
})
