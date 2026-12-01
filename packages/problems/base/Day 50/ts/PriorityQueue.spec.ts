import { expect, it } from 'vitest'
import { PriorityQueue } from './PriorityQueue'

it('按自定义优先级取出项目并处理空队列', () => {
  const queue = new PriorityQueue((a, b) => Number(a) - Number(b))
  queue.add(7)
  queue.add(2)
  queue.add(5)
  expect(queue.peek()).toBe(2)
  expect(queue.size).toBe(3)
  expect([queue.poll(), queue.poll(), queue.poll(), queue.poll()]).toEqual([2, 5, 7, undefined])
})

it('反向比较器改变优先级并保留相等项', () => {
  const queue = new PriorityQueue<number>((a, b) => b - a)
  for (const value of [4, 9, 9])
    queue.add(value)
  expect([queue.poll(), queue.poll(), queue.poll()]).toEqual([9, 9, 4])
  expect(queue.peek()).toBeUndefined()
})
