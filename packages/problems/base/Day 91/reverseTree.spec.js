import { expect, it } from 'vitest'
import { reverseTree } from './reverseTree'

it('在同一棵树上交换分支，保留节点引用', () => {
  const leaf = { value: 8, left: null, right: null }
  const root = { value: 4, left: leaf, right: null }
  expect(reverseTree(root)).toBe(root)
  expect(root.left).toBeNull()
  expect(root.right).toBe(leaf)
  expect(reverseTree(null)).toBeNull()
})
