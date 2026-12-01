import { expect, it, vi } from 'vitest'
import { promiseRace } from './promiseRace'

it('转发第一项已完成的结果或拒绝原因', async () => {
  await expect(promiseRace([Promise.resolve('先'), '后'])).resolves.toBe('先')
  await expect(promiseRace([Promise.reject('先失败'), '后'])).rejects.toBe('先失败')
})

it('空竞争保持等待', async () => {
  const seen = vi.fn()
  promiseRace([]).then(seen, seen)
  await Promise.resolve()
  expect(seen).not.toHaveBeenCalled()
})
