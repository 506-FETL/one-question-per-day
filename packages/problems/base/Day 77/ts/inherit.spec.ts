import { expect, it } from 'vitest'
import { inherit } from './inherit'

it('连接两条继承链并保留子类原型', () => {
  function Parent() {}
  function Child() {}
  const original = Child.prototype
  inherit(Child, Parent)
  expect(Object.getPrototypeOf(Child)).toBe(Parent)
  expect(Object.getPrototypeOf(Child.prototype)).toBe(Parent.prototype)
  expect(Child.prototype).toBe(original)
})
