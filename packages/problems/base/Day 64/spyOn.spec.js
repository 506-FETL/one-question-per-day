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
