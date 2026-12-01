import { expect, it, vi } from 'vitest'
import { throttle } from './throttle'

it('立即执行第一次，窗口尾部只执行最后一次', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = throttle(seen, 100)
    run('A')
    run('B')
    run('C')
    expect(seen.mock.calls).toEqual([['A']])
    vi.advanceTimersByTime(100)
    expect(seen.mock.calls).toEqual([['A'], ['C']])
    vi.advanceTimersByTime(100)
    expect(seen).toHaveBeenCalledTimes(2)
  }
  finally {
    vi.useRealTimers()
  }
})

it('尾部补发也开启新的节流窗口', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = throttle(seen, 100)
    run('A')
    run('B')
    vi.advanceTimersByTime(100)
    run('C')
    expect(seen.mock.calls).toEqual([['A'], ['B']])
    vi.advanceTimersByTime(100)
    expect(seen.mock.calls).toEqual([['A'], ['B'], ['C']])
  }
  finally {
    vi.useRealTimers()
  }
})
