import { expect, it } from 'vitest'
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
