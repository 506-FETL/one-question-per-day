import { expect, it, vi } from 'vitest'
import { once } from './once'

it('初次抛错可以重试，成功后忽略新参数', () => {
  let count = 0
  const run = once(() => {
    count++
    if (count === 1)
      throw new Error('稍后重试')
    return 8
  })
  expect(() => run()).toThrow('稍后重试')
  expect(run()).toBe(8)
  expect(run()).toBe(8)
  expect(count).toBe(2)
})

it('undefined 是可以缓存的成功结果', () => {
  const fn = vi.fn(() => undefined)
  const run = once(fn)
  expect(run()).toBeUndefined()
  expect(run()).toBeUndefined()
  expect(fn).toHaveBeenCalledTimes(1)
})
