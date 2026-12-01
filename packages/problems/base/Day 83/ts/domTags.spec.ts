// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { domTags } from './domTags'

it('按首次访问顺序返回不同标签', () => {
  const root = document.createElement('div')
  root.innerHTML = '<p><b>文本</b></p><p><i>第二项</i></p>'
  expect(domTags(root)).toEqual(['div', 'p', 'b', 'i'])
  expect(domTags(null)).toEqual([])
})

it('重复标签的子树仍需继续访问', () => {
  const node = document.createElement('div')
  node.innerHTML = '<p><b></b></p><p><i></i></p>'
  expect(domTags(node)).toEqual(['div', 'p', 'b', 'i'])
})
