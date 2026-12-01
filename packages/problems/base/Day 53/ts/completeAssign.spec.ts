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

it('复制数据属性时保留只读标记', () => {
  const from = Object.defineProperty({}, 'id', { value: 6, enumerable: true, writable: false })
  const result = completeAssign({}, from)
  expect(Object.getOwnPropertyDescriptor(result, 'id')).toMatchObject({ writable: false, value: 6 })
})
