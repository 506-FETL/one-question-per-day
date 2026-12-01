import { expect, it } from 'vitest'
import { curry, placeholder } from './curry'

it('后续调用从左到右填空位', () => {
  const nested = curry((a = 0, b = 0, c = 0) => [a, b, c])
  const collect = (a = 0, b = 0, c = 0) => [a, b, c]
  Object.defineProperty(collect, 'length', { value: 3 })
  const pending = curry(collect)(placeholder, 4, placeholder)
  if (typeof pending !== 'function')
    throw new TypeError('仍有占位符')
  expect(pending(2, 6)).toEqual([2, 4, 6])
  expect(nested()).toEqual([0, 0, 0])
})

it('同一份占位参数可以独立补全两次', () => {
  const pending = curry((a: string, b: string) => a + b)(placeholder, '元')
  if (typeof pending !== 'function')
    throw new Error('首项仍为空位')
  expect(pending('五')).toBe('五元')
  expect(pending('六')).toBe('六元')
})
