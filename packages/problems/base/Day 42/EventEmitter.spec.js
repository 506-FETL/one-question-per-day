import { expect, it, vi } from 'vitest'
import { EventEmitter } from './EventEmitter'

it('同一个回调可独立订阅和释放', () => {
  const emitter = new EventEmitter()
  const listener = vi.fn()
  const first = emitter.subscribe('ready', listener)
  emitter.subscribe('ready', listener)
  emitter.emit('ready', 2)
  first.release()
  first.release()
  emitter.emit('ready', 5)
  expect(listener.mock.calls).toEqual([[2], [2], [5]])
})
