import { expect, it } from 'vitest'
import { update } from './update'

it('沿修改路径复制并复用其他分支', () => {
  const value = { a: [1], b: { keep: true } }
  const result = update(value, { a: { $push: [2] } })
  expect(result).toEqual({ a: [1, 2], b: { keep: true } })
  expect(result.b).toBe(value.b)
  expect(value.a).toEqual([1])
})

it('命令可以写入假值并保留不相关的字段', () => {
  const original = { visible: true, value: 3 }
  expect(update(original, { visible: { $set: false }, value: { $apply: (n: number) => n * 2 } }))
    .toEqual({ visible: false, value: 6 })
  expect(original).toEqual({ visible: true, value: 3 })
})
