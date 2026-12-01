import { expect, it } from 'vitest'
import { Queue } from './Queue'

it('交错入队和出队仍保持先入先出', () => {
  const queue = new Queue()
  queue.enqueue(8)
  queue.enqueue(3)
  expect(queue.dequeue()).toBe(8)
  queue.enqueue(5)
  expect(queue.peek()).toBe(3)
  expect(queue.size).toBe(2)
  expect(queue.dequeue()).toBe(3)
  expect(queue.dequeue()).toBe(5)
  expect(queue.dequeue()).toBeUndefined()
})

it('清空后仍可再次入队', () => {
  const queue = new Queue<number>()
  expect(queue.peek()).toBeUndefined()
  queue.enqueue(1)
  queue.dequeue()
  expect(queue.size).toBe(0)
  queue.enqueue(2)
  expect(queue.peek()).toBe(2)
  expect(queue.dequeue()).toBe(2)
})
