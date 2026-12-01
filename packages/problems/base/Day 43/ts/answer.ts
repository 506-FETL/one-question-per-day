export class NodeStore<T> {
  #values = new WeakMap<Node, T>()

  set(node: Node, value: T) {
    this.#values.set(node, value)
  }

  get(node: Node) {
    return this.#values.get(node)
  }

  has(node: Node) {
    return this.#values.has(node)
  }
}
