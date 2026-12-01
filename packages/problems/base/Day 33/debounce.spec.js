import { expect, it, vi } from 'vitest'
import { debounce } from './debounce'

it('首尾都启用时不会重复执行单次调用', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = debounce(seen, 100, { leading: true, trailing: true })
    run('A')
    vi.advanceTimersByTime(100)
    expect(seen.mock.calls).toEqual([['A']])
    run('B')
    run('C')
    vi.advanceTimersByTime(100)
    expect(seen.mock.calls).toEqual([['A'], ['B'], ['C']])
  }
  finally {
    vi.useRealTimers()
  }
})

it('只启用首次执行时静默后恢复', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = debounce(seen, 50, { leading: true, trailing: false })
    run('A')
    run('B')
    vi.advanceTimersByTime(50)
    run('C')
    expect(seen.mock.calls).toEqual([['A'], ['C']])
  }
  finally {
    vi.useRealTimers()
  }
})
