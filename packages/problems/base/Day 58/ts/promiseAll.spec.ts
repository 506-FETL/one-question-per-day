import { expect, it } from 'vitest'
import { promiseAll } from './promiseAll'

it('保留迭代顺序并支持非 Promise 值', async () => {
  await expect(promiseAll(new Set([Promise.resolve(4), 9]))).resolves.toEqual([4, 9])
  await expect(promiseAll([])).resolves.toEqual([])
  await expect(promiseAll([Promise.reject(new Error('失败'))])).rejects.toThrow('失败')
})

it('拒绝原因原样传递，其他任务无需先完成', async () => {
  const reason = { id: 3 }
  const waiting = new Promise<number>(() => {})
  await expect(promiseAll([waiting, Promise.reject(reason)])).rejects.toBe(reason)
})
