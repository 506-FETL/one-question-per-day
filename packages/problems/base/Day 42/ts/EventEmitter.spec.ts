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

it('释放后重新订阅不会受旧凭据影响', () => {
  const bus = new EventEmitter()
  const seen = vi.fn()
  const old = bus.subscribe('ready', seen)
  old.release()
  bus.subscribe('ready', seen)
  old.release()
  bus.emit('other')
  bus.emit('ready', 4)
  expect(seen.mock.calls).toEqual([[4]])
})
