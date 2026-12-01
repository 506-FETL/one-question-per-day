import { expect, it } from 'vitest'
import { sum } from './sum'

it('数值转换读取当前总和且分支独立', () => {
  const first = sum(4)
  expect(Number(first(3)(-2))).toBe(5)
  expect(Number(first)).toBe(4)
  expect(Number(first(0))).toBe(4)
})

it('同一条累加链能保留零值和独立的分支', () => {
  const base = sum(4)
  expect(Number(base(-4))).toBe(0)
  expect(Number(base(0))).toBe(4)
  expect(Number(base)).toBe(4)
})
