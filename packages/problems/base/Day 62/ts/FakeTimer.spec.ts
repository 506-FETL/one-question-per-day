import { expect, it } from 'vitest'
import { FakeTimer } from './FakeTimer'

it('按时间顺序运行，并执行回调内新增的待办', () => {
  const time = new FakeTimer()
  const seen: number[] = []
  time.setTimeout(() => {
    seen.push(time.now())
    time.setTimeout(() => seen.push(time.now()), 2)
  }, 3)
  const canceled = time.setTimeout(() => seen.push(-1), 4)
  time.clearTimeout(canceled)
  time.tick(10)
  expect(seen).toEqual([3, 5])
  expect(time.now()).toBe(10)
})
