import { expect, it } from 'vitest'
import { selectionSort } from './selectionSort'

it('按升序原地排列', () => {
  const data = [4, 0, 6, -3]
  expect(selectionSort(data)).toBe(data)
  expect(data).toEqual([-3, 0, 4, 6])
})

it('每轮最小项已经就位时保持原序', () => {
  const values = [-2, 0, 8]
  expect(selectionSort(values)).toBe(values)
  expect(values).toEqual([-2, 0, 8])
})
