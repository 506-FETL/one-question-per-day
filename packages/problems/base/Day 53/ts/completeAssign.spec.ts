import { expect, it, vi } from 'vitest'
import { completeAssign } from './completeAssign'

it('保留 getter，复制时不读取值', () => {
  const getter = vi.fn(() => 5)
  const source = Object.defineProperty({}, 'value', { get: getter, enumerable: true })
  const target = completeAssign({}, source)
  expect(getter).not.toHaveBeenCalled()
  expect(Object.getOwnPropertyDescriptor(target, 'value')?.get).toBe(getter)
  expect(Reflect.get(target, 'value')).toBe(5)
})
