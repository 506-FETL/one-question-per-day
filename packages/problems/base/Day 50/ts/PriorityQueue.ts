export class PriorityQueue<T> {
  constructor(_compare: (left: T, right: T) => number) {}

  get size(): number {
    throw new Error('待实现')
  }

  add(_value: T): void {
    throw new Error('待实现')
  }

  peek(): T | undefined {
    throw new Error('待实现')
  }

  poll(): T | undefined {
    throw new Error('待实现')
  }
}
