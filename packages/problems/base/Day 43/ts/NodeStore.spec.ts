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

it('克隆节点不会继承原节点的数据', () => {
  const source = document.createElement('section')
  const clone = source.cloneNode(true)
  const store = new NodeStore<string>()
  store.set(source, '旧')
  store.set(source, '新')
  expect(store.get(source)).toBe('新')
  expect(store.has(clone)).toBe(false)
})
