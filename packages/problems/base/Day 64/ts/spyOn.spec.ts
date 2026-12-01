import { expect, it } from 'vitest'
import { spyOn } from './spyOn'

it('记录参数并恢复原方法', () => {
  const meter = {
    value: 2,
    add(amount = 0) {
      this.value += amount
      return this.value
    },
  }
  const original = meter.add
  const spy = spyOn(meter, 'add')
  expect(meter.add(4)).toBe(6)
  expect(spy.calls).toEqual([[4]])
  spy.restore()
  expect(meter.add).toBe(original)
})

it('恢复继承的方法时删除临时自有属性', () => {
  class Meter {
    read() { return 3 }
  }
  const meter = new Meter()
  const spy = spyOn(meter, 'read')
  expect(meter.read()).toBe(3)
  spy.restore()
  expect(Object.hasOwn(meter, 'read')).toBe(false)
  expect(meter.read).toBe(Meter.prototype.read)
})
