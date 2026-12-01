import { expect, it } from 'vitest'
import { sum } from './sum'

it('数值转换读取当前总和且分支独立', () => {
  const first = sum(4)
  expect(Number(first(3)(-2))).toBe(5)
  expect(Number(first)).toBe(4)
  expect(Number(first(0))).toBe(4)
})
