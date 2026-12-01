// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { NodeStore } from './NodeStore'

it('按节点身份区分键，并区分不存在和已存 undefined', () => {
  const first = document.createElement('p')
  const second = document.createElement('p')
  const store = new NodeStore()
  store.set(first, undefined)
  expect(store.has(first)).toBe(true)
  expect(store.has(second)).toBe(false)
  store.set(second, 8)
  expect(store.get(second)).toBe(8)
})
