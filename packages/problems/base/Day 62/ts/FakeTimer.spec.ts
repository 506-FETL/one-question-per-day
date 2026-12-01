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

it('同一时刻按登记顺序运行且负增量不改变时间', () => {
  const clock = new FakeTimer()
  const calls: string[] = []
  clock.setTimeout(() => calls.push('先'), 5)
  clock.setTimeout(() => calls.push('后'), 5)
  clock.tick(5)
  expect(calls).toEqual(['先', '后'])
  expect(() => clock.tick(-1)).toThrow(RangeError)
  expect(clock.now()).toBe(5)
})
