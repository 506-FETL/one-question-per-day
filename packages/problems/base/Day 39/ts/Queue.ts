export class Queue<T> {
  enqueue(_value: T): void {
    throw new Error('待实现')
  }

  dequeue(): T | undefined {
    throw new Error('待实现')
  }

  peek(): T | undefined {
    throw new Error('待实现')
  }

  get size(): number {
    throw new Error('待实现')
  }
}
