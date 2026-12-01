import { expect, it, vi } from 'vitest'
import { debounce } from './debounce'

it('只执行静默前的最后一次调用', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = debounce(seen, 100)
    run('A')
    vi.advanceTimersByTime(80)
    run('B')
    vi.advanceTimersByTime(99)
    expect(seen).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(seen.mock.calls).toEqual([['B']])
  }
  finally {
    vi.useRealTimers()
  }
})

it('静默期结束后的输入可以开启新一轮', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = debounce(seen, 100)
    run('cat')
    vi.advanceTimersByTime(100)
    run('dog')
    vi.advanceTimersByTime(99)
    expect(seen.mock.calls).toEqual([['cat']])
    vi.advanceTimersByTime(1)
    expect(seen.mock.calls).toEqual([['cat'], ['dog']])
  }
  finally {
    vi.useRealTimers()
  }
})
