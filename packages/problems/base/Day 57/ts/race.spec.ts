import { expect, it, vi } from 'vitest'
import { race } from './race'

it('采用最早结束的结果', async () => {
  const run = race([
    done => queueMicrotask(() => done(null, '慢')),
    done => done(null, '快'),
  ])
  const result = await new Promise((resolve, reject) => {
    run((error, value) => error == null ? resolve(value) : reject(error), 4)
  })
  expect(result).toBe('快')
})

it('重复回调和后续异常均不改变首次结果', async () => {
  const done = vi.fn()
  race([(finish) => {
    finish(null, '先')
    throw new Error('迟到')
  }])(done, null)
  await Promise.resolve()
  expect(done.mock.calls).toEqual([[null, '先']])
})
