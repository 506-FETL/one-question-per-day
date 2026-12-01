import { expect, it, vi } from 'vitest'
import { createTimeoutRegistry } from './createTimeoutRegistry'

it('只取消登记的任务', () => {
  vi.useFakeTimers()
  try {
    const registry = createTimeoutRegistry()
    const managed = vi.fn()
    const unmanaged = vi.fn()
    registry.setTimeout(managed, 100)
    setTimeout(unmanaged, 100)
    registry.clearAllTimeout()
    vi.advanceTimersByTime(100)
    expect(managed).not.toHaveBeenCalled()
    expect(unmanaged).toHaveBeenCalledOnce()
  }
  finally {
    vi.useRealTimers()
  }
})

it('清空后可以继续安排带参数的新任务', () => {
  vi.useFakeTimers()
  try {
    const timers = createTimeoutRegistry()
    const seen = vi.fn()
    timers.setTimeout(seen, 5, 1)
    timers.clearAllTimeout()
    timers.clearAllTimeout()
    timers.setTimeout(seen, 10, 2)
    vi.advanceTimersByTime(10)
    expect(seen.mock.calls).toEqual([[2]])
  }
  finally {
    vi.useRealTimers()
  }
})
