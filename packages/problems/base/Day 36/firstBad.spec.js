import { expect, it, vi } from 'vitest'
import { firstBad } from './firstBad'

it('返回最早的故障版本，处理找不到的情况', () => {
  expect(firstBad(version => version >= 5)(8)).toBe(5)
  expect(firstBad(() => false)(6)).toBe(-1)
  expect(firstBad(() => true)(1)).toBe(1)
})

it('没有可查询版本时不访问哨兵位置', () => {
  const isBad = vi.fn(() => true)
  expect(firstBad(isBad)(0)).toBe(-1)
  expect(isBad).not.toHaveBeenCalled()
})
