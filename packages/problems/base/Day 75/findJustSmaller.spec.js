import { expect, it } from 'vitest'
import { findJustSmaller } from './findJustSmaller'

it('跳过相等项并正确处理缺失目标', () => {
  expect(findJustSmaller([3, 6, 6, 10], 6)).toBe(3)
  expect(findJustSmaller([3, 6, 6, 10], 9)).toBe(6)
  expect(findJustSmaller([3, 6], 3)).toBeUndefined()
})
