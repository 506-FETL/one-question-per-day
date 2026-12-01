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
