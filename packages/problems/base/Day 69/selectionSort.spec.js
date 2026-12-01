import { expect, it } from 'vitest'
import { selectionSort } from './selectionSort'

it('按升序原地排列', () => {
  const data = [4, 0, 6, -3]
  expect(selectionSort(data)).toBe(data)
  expect(data).toEqual([-3, 0, 4, 6])
})
