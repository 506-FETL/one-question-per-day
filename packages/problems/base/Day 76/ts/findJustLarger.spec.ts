import { expect, it } from 'vitest'
import { findJustLarger } from './findJustLarger'

it('只接受严格大于目标的值', () => {
  expect(findJustLarger([3, 6, 6, 10], 6)).toBe(10)
  expect(findJustLarger([3, 6, 6, 10], 5)).toBe(6)
  expect(findJustLarger([3, 6], 6)).toBeUndefined()
})
