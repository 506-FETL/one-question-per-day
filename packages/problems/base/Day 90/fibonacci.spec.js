import { expect, it } from 'vitest'
import { fibonacci } from './fibonacci'

it('使用指定起始值产生序列', () => {
  expect([0, 1, 2, 3, 10].map(fibonacci)).toEqual([0, 1, 1, 2, 55])
})

it('安全整数范围末端仍能保留精度', () => {
  expect(fibonacci(78)).toBe(8944394323791464)
})
