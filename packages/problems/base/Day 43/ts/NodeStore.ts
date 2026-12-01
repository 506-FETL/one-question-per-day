export class NodeStore<T> {
  set(_node: Node, _value: T): void {
    throw new Error('待实现')
  }

  get(_node: Node): T | undefined {
    throw new Error('待实现')
  }

  has(_node: Node): boolean {
    throw new Error('待实现')
  }
}
