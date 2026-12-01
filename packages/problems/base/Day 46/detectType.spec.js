import { expect, it } from 'vitest'
import { detectType } from './detectType'

it('区分基本类型、数组和内建对象', () => {
  expect([null, undefined, [], new Map(), new Date()].map(detectType))
    .toEqual(['null', 'undefined', 'array', 'map', 'date'])
})

it('自定义的内建标签按小写返回', () => {
  expect(detectType({ [Symbol.toStringTag]: 'Widget' })).toBe('widget')
})
