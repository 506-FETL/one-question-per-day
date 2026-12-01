import { expect, it } from 'vitest'
import { promiseAny } from './promiseAny'

it('忽略个别失败，并在所有项都失败时汇总原因', async () => {
  await expect(promiseAny([Promise.reject('甲'), 7])).resolves.toBe(7)
  await expect(promiseAny([Promise.reject('甲'), Promise.reject('乙')]))
    .rejects
    .toMatchObject({ errors: ['甲', '乙'] })
})

it('空输入产生没有子错误的 AggregateError', async () => {
  await expect(promiseAny([])).rejects.toBeInstanceOf(AggregateError)
  await expect(promiseAny([])).rejects.toMatchObject({ errors: [] })
})
