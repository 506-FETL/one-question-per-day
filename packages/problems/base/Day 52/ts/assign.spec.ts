import { expect, it, vi } from 'vitest'
import { assign } from './assign'

it('只复制可枚举自有属性，保留 Symbol 键', () => {
  const key = Symbol('id')
  const source = Object.defineProperty({ visible: 4, [key]: 6 }, 'hidden', { value: 7 })
  const target = { visible: 1 }
  expect(assign(target, source, null)).toBe(target)
  expect(target).toEqual({ visible: 4, [key]: 6 })
})

it('读取 getter 一次，并忽略继承来的字段', () => {
  const get = vi.fn(() => 7)
  const source = Object.create({ inherited: true })
  Object.defineProperty(source, 'value', { get, enumerable: true })
  expect(assign({}, source)).toEqual({ value: 7 })
  expect(get).toHaveBeenCalledTimes(1)
})
