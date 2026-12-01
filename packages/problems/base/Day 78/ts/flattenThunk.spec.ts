import { expect, it } from 'vitest'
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
