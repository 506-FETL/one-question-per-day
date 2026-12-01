import { expect, it } from 'vitest'
import { insertionSort } from './insertionSort'

it('对乱序数组原地排序并保留重复值', () => {
  const values = [9, 5, 1, 5]
  expect(insertionSort(values)).toBe(values)
  expect(values).toEqual([1, 5, 5, 9])
  expect(insertionSort([3])).toEqual([3])
})

it('插入新的最小项后保留全部已排序元素', () => {
  const values = [2, 3, 4, -1]
  expect(insertionSort(values)).toBe(values)
  expect(values).toEqual([-1, 2, 3, 4])
})
