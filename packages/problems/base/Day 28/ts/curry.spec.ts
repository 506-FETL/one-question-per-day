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
