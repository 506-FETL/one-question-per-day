export interface ListNode<T> {
  value: T
  next: ListNode<T> | null
}

export function reverseList<T>(_head: ListNode<T> | null): ListNode<T> | null {
  throw new Error('待实现')
}
