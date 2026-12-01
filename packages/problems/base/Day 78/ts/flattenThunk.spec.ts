import { expect, it, vi } from 'vitest'
import { flattenThunk } from './flattenThunk'

it('一直执行到得到普通值', async () => {
  const inner = (next: (error: unknown, value?: number) => void) => next(null, 42)
  const result = await new Promise((resolve, reject) => {
    flattenThunk(done => done(null, inner))(
      (error, value) => error == null ? resolve(value) : reject(error),
    )
  })
  expect(result).toBe(42)
})

it('内层失败后忽略重复交付', async () => {
  const done = vi.fn()
  const error = new Error('中断')
  await new Promise<void>((resolve) => {
    flattenThunk<number>(next => next(null, (inner) => {
      inner(error)
      inner(null, 3)
    }))((reason, value) => {
      done(reason, value)
      resolve()
    })
  })
  expect(done.mock.calls).toEqual([[error, undefined]])
})
