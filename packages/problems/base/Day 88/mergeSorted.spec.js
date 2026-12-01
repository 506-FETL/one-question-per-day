import { expect, it } from 'vitest'
import { mergeSorted } from './mergeSorted'

it('合并不同长度的输入并保留重复值', () => {
  expect(mergeSorted([1, 5, 5], [2, 5, 9])).toEqual([1, 2, 5, 5, 5, 9])
  expect(mergeSorted([], [-2, 0])).toEqual([-2, 0])
})

it('一份输入为空仍生成独立结果', () => {
  const source = [4, 6]
  const merged = mergeSorted(source, [])
  merged.push(7)
  expect(source).toEqual([4, 6])
})
