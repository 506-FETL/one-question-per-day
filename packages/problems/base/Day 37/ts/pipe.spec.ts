import { expect, it, vi } from 'vitest'
import { pipe } from './pipe'

it('按顺序执行并支持空管道', () => {
  expect(pipe(value => Number(value) + 2, value => Number(value) * 3)(4)).toBe(18)
  expect(pipe()('原值')).toBe('原值')
})

it('中间步骤出错时停止运行后续步骤', () => {
  const fail = new Error('无效记录')
  const last = vi.fn((value: number) => value)
  const run = pipe<number>(() => {
    throw fail
  }, last)
  expect(() => run(8)).toThrow(fail)
  expect(last).not.toHaveBeenCalled()
})
