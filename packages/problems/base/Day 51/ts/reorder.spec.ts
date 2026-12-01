import { expect, it } from 'vitest'
import { reorder } from './reorder'

it('原地完成重排，并将下标数组恢复为自然顺序', () => {
  const values = ['a', 'b', 'c']
  const places = [2, 0, 1]
  expect(reorder(values, places)).toBe(values)
  expect(values).toEqual(['b', 'c', 'a'])
  expect(places).toEqual([0, 1, 2])
})

it('已经就位的元素不参与交换', () => {
  const values = ['a', 'b', 'c', 'd']
  const positions = [0, 2, 1, 3]
  expect(reorder(values, positions)).toEqual(['a', 'c', 'b', 'd'])
  expect(positions).toEqual([0, 1, 2, 3])
})
