// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { getTreeHeight } from './getTreeHeight'

it('空树高度为零，按最深元素统计层数', () => {
  const root = document.createElement('main')
  root.innerHTML = '<div><p>文字</p></div>'
  expect(getTreeHeight(root)).toBe(3)
  expect(getTreeHeight(null)).toBe(0)
})
