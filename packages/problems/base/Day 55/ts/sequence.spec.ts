import { expect, it } from 'vitest'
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
