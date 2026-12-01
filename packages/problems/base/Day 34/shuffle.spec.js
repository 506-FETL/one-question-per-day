import { expect, it, vi } from 'vitest'
import { shuffle } from './shuffle'

it('可注入固定随机数，并保留原数组引用', () => {
  const values = [1, 2, 3]
  expect(shuffle(values, () => 0)).toBe(values)
  expect(values).toEqual([2, 3, 1])
  const random = vi.fn()
  expect(shuffle([], random)).toEqual([])
  expect(random).not.toHaveBeenCalled()
})

it('随机源选中当前位置时允许排列不变', () => {
  const input = [2, 2, 3]
  expect(shuffle(input, () => 0.999)).toEqual([2, 2, 3])
})
