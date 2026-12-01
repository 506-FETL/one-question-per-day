import { expect, it } from 'vitest'
import { pipe } from './pipe'

it('按顺序执行并支持空管道', () => {
  expect(pipe(value => Number(value) + 2, value => Number(value) * 3)(4)).toBe(18)
  expect(pipe()('原值')).toBe('原值')
})
