import { expect, it } from 'vitest'
import { flat } from './flat'

it('默认展开一层，并且能够完全展开', () => {
  expect(flat([1, [2, [3]]])).toEqual([1, 2, [3]])
  expect(flat([1, [2, [3]]], Infinity)).toEqual([1, 2, 3])
  expect(flat([1, [2]], -1)).toEqual([1, [2]])
})

it('未展开的数组保留引用，空槽和 undefined 可区分', () => {
  const nested = [4]
  expect(flat([, undefined, nested], 0)).toEqual([undefined, nested])
  expect(flat([nested], 0)[0]).toBe(nested)
})
