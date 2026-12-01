import { expect, it } from 'vitest'
import { update } from './update'

it('沿修改路径复制并复用其他分支', () => {
  const value = { a: [1], b: { keep: true } }
  const result = update(value, { a: { $push: [2] } })
  expect(result).toEqual({ a: [1, 2], b: { keep: true } })
  expect(result.b).toBe(value.b)
  expect(value.a).toEqual([1])
})
