// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { getTreeHeight } from './getTreeHeight'

it('空树高度为零，按最深元素统计层数', () => {
  const root = document.createElement('main')
  root.innerHTML = '<div><p>文字</p></div>'
  expect(getTreeHeight(root)).toBe(3)
  expect(getTreeHeight(null)).toBe(0)
})

it('只有文本的根也算一层', () => {
  const leaf = document.createElement('p')
  leaf.append('内容', document.createComment('注释'))
  expect(getTreeHeight(leaf)).toBe(1)
})
