import { expect, it } from 'vitest'
import { curry } from './curry'

it('分批传递参数，并保留可重复使用的分支', () => {
  const add = curry((...values) => values.reduce((sum, value) => Number(sum) + Number(value), 0))
  expect(add()).toBe(0)
  function total(a = 0, b = 0, c = 0) {
    return a + b + c
  }
  Object.defineProperty(total, 'length', { value: 3 })
  const withTwo = curry(total)(2)
  if (typeof withTwo !== 'function')
    throw new TypeError('还需要两个参数')
  expect(withTwo(3, 4)).toBe(9)
  expect(withTwo(4, 5)).toBe(11)
})
