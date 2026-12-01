export class NodeStore {
  #values = new WeakMap()

  set(node, value) {
    this.#values.set(node, value)
  }

  get(node) {
    return this.#values.get(node)
  }

  has(node) {
    return this.#values.has(node)
  }
}
