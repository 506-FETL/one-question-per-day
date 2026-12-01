import { expect, it, vi } from 'vitest'
import { sequence } from './sequence'

it('前一步的结果进入下一步', async () => {
  const run = sequence([
    (done, value) => done(null, Number(value) + 2),
    (done, value) => done(null, Number(value) * 3),
  ])
  const result = await new Promise((resolve, reject) => {
    run((error, value) => error == null ? resolve(value) : reject(error), 4)
  })
  expect(result).toBe(18)
})

it('失败会阻止后面的串行任务启动', async () => {
  const last = vi.fn()
  const error = new Error('停止')
  const run = sequence<number>([done => done(error), last])
  await new Promise<void>(resolve => run((reason) => {
    expect(reason).toBe(error)
    resolve()
  }, 4))
  expect(last).not.toHaveBeenCalled()
})
