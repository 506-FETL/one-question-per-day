import { expect, it } from 'vitest'
import { deepEqual } from './deepEqual'

it('比较嵌套值，并在循环中终止', () => {
  const left = { n: 4, self: {} }
  const right = { n: 4, self: {} }
  left.self = left
  right.self = right
  expect(deepEqual(left, right)).toBe(true)
  right.n = 5
  expect(deepEqual(left, right)).toBe(false)
})

it('空槽和显式 undefined 拥有不同的自有键', () => {
  expect(deepEqual(Array.from({ length: 1 }), new Array(1))).toBe(false)
  expect(deepEqual(Number.NaN, Number.NaN)).toBe(true)
})
