import { expect, it } from 'vitest'
import { fibonacci } from './fibonacci'

it('使用指定起始值产生序列', () => {
  expect([0, 1, 2, 3, 10].map(fibonacci)).toEqual([0, 1, 1, 2, 55])
})
