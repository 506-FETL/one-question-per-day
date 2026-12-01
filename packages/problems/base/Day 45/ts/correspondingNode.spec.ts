// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { correspondingNode } from './correspondingNode'

it('沿元素子节点路径查找，忽略文本节点', () => {
  const first = document.createElement('div')
  const second = document.createElement('div')
  const child = document.createElement('section')
  const expected = document.createElement('section')
  first.append('标签前的文本', child)
  second.append(expected)
  expect(correspondingNode(first, second, child)).toBe(expected)
  expect(correspondingNode(first, second, first)).toBe(second)
  expect(correspondingNode(first, second, document.body)).toBeNull()
})

it('目标树中途缺失路径时返回 null', () => {
  const source = document.createElement('div')
  const target = document.createElement('b')
  source.append(target)
  expect(correspondingNode(source, document.createElement('div'), target)).toBeNull()
})
