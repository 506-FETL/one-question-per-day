import { expect, it } from 'vitest'
import { reverseList } from './reverseList'

it('复用节点并让旧表头指向空', () => {
  const last = { value: 8, next: null }
  const first = { value: 3, next: last }
  const reversed = reverseList(first)
  expect(reversed).toBe(last)
  expect(reversed?.next).toBe(first)
  expect(first.next).toBeNull()
  expect(reverseList(null)).toBeNull()
})
