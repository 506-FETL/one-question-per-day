import { expect, it } from 'vitest'
import { assign } from './assign'

it('只复制可枚举自有属性，保留 Symbol 键', () => {
  const key = Symbol('id')
  const source = Object.defineProperty({ visible: 4, [key]: 6 }, 'hidden', { value: 7 })
  const target = { visible: 1 }
  expect(assign(target, source, null)).toBe(target)
  expect(target).toEqual({ visible: 4, [key]: 6 })
})
