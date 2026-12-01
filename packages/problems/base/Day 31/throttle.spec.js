import { expect, it, vi } from 'vitest'
import { throttle } from './throttle'

it('只开启末尾执行时，等待后收到最后一组参数', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = throttle(seen, 100, { leading: false })
    run('A')
    run('B')
    expect(seen).not.toHaveBeenCalled()
    vi.advanceTimersByTime(100)
    expect(seen.mock.calls).toEqual([['B']])
  }
  finally {
    vi.useRealTimers()
  }
})

it('关闭两个边缘时没有回调也没有计时任务', () => {
  vi.useFakeTimers()
  try {
    const seen = vi.fn()
    const run = throttle(seen, 80, { leading: false, trailing: false })
    run(1)
    expect(vi.getTimerCount()).toBe(0)
    expect(seen).not.toHaveBeenCalled()
  }
  finally {
    vi.useRealTimers()
  }
})
