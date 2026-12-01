import { expect, it } from 'vitest'
import { allSettled } from './allSettled'

it('包含成功值和失败原因', async () => {
  await expect(allSettled([Promise.reject('失败'), 8])).resolves.toEqual([
    { status: 'rejected', reason: '失败' },
    { status: 'fulfilled', value: 8 },
  ])
  await expect(allSettled([])).resolves.toEqual([])
})

it('全失败仍正常返回记录', async () => {
  await expect(allSettled([Promise.reject(0), Promise.reject('')])).resolves.toEqual([
    { status: 'rejected', reason: 0 },
    { status: 'rejected', reason: '' },
  ])
})
