import { expect, it, vi } from 'vitest'
import { memo } from './memo'

it('同一组参数只运行一次，undefined 也可缓存', () => {
  const original = vi.fn()
  const cached = memo(original)
  cached(1, 2)
  cached(1, 2)
  cached(2, 1)
  expect(original.mock.calls).toEqual([[1, 2], [2, 1]])
})

it('成功返回 undefined 也应按接收者命中缓存', () => {
  const original = vi.fn(() => undefined)
  const cached = memo(original)
  const first = { cached }
  first.cached()
  first.cached()
  const second = { cached }
  second.cached()
  expect(original).toHaveBeenCalledTimes(2)
})
