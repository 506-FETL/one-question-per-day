import { expect, it } from 'vitest'
import { flat } from './flat'

it('默认展开一层，并且能够完全展开', () => {
  expect(flat([1, [2, [3]]])).toEqual([1, 2, [3]])
  expect(flat([1, [2, [3]]], Infinity)).toEqual([1, 2, 3])
  expect(flat([1, [2]], -1)).toEqual([1, [2]])
})
