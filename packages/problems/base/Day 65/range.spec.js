import { expect, it } from 'vitest'
import { range } from './range'

it('返回包含两个端点的范围，并支持空结果', () => {
  expect([...range(-1, 2)]).toEqual([-1, 0, 1, 2])
  expect([...range(4, 4)]).toEqual([4])
  expect([...range(4, 2)]).toEqual([])
})
