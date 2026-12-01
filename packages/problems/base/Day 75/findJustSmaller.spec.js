import { expect, it } from 'vitest'
import { findJustSmaller } from './findJustSmaller'

it('跳过相等项并正确处理缺失目标', () => {
  expect(findJustSmaller([3, 6, 6, 10], 6)).toBe(3)
  expect(findJustSmaller([3, 6, 6, 10], 9)).toBe(6)
  expect(findJustSmaller([3, 6], 3)).toBeUndefined()
})

it('目标高于所有档位时返回最后一项', () => {
  expect(findJustSmaller([-3, 0], 1)).toBe(0)
  expect(findJustSmaller([], 1)).toBeUndefined()
})
