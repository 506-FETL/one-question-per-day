import { expect, it, vi } from 'vitest'
import { parallel } from './parallel'

it('按任务输入顺序组织成功结果', async () => {
  const run = parallel([
    done => queueMicrotask(() => done(null, '第一')),
    done => done(null, '第二'),
  ])
  const result = await new Promise((resolve, reject) => {
    run((error, value) => error == null ? resolve(value) : reject(error), 4)
  })
  expect(result).toEqual(['第一', '第二'])
})

it('空任务列表产生空数组', async () => {
  const done = vi.fn()
  parallel([])(done, null)
  await Promise.resolve()
  expect(done.mock.calls).toEqual([[null, []]])
})
