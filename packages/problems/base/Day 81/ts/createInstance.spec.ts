import { expect, it } from 'vitest'
import { createInstance } from './createInstance'

it('建立原型，并采用构造器主动返回的对象', () => {
  function Packet(this: object, value = 0) {
    Object.assign(this, { value })
  }
  function Override() {
    return { replaced: true }
  }
  expect(createInstance(Packet, 6)).toBeInstanceOf(Packet)
  expect(createInstance(Packet, 6)).toHaveProperty('value', 6)
  expect(createInstance(Override)).toEqual({ replaced: true })
})

it('构造器可以显式交付一个函数', () => {
  const replacement = () => 5
  function Maker() {
    return replacement
  }
  expect(createInstance(Maker)).toBe(replacement)
})
