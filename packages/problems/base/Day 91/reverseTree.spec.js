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

it('连续两次镜像使多层连接恢复', () => {
  const leaf = { value: 1, left: null, right: null }
  const branch = { value: 2, left: leaf, right: null }
  const root = { value: 4, left: branch, right: null }
  reverseTree(root)
  expect(root.right).toBe(branch)
  expect(branch.right).toBe(leaf)
  reverseTree(root)
  expect(root.left).toBe(branch)
  expect(branch.left).toBe(leaf)
})
