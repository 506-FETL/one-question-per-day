export interface ListNode<T> {
  value: T
  next: ListNode<T> | null
}

export function reverseList<T>(head: ListNode<T> | null): ListNode<T> | null {
  let previous: ListNode<T> | null = null
  let current = head
  while (current) {
    const next = current.next
    current.next = previous
    previous = current
    current = next
  }
  return previous
}
