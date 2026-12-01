export class Queue {
  #incoming = []
  #outgoing = []

  #prepareFront() {
    if (!this.#outgoing.length) {
      while (this.#incoming.length)
        this.#outgoing.push(this.#incoming.pop())
    }
  }

  enqueue(value) {
    this.#incoming.push(value)
  }

  dequeue() {
    this.#prepareFront()
    return this.#outgoing.pop()
  }

  peek() {
    this.#prepareFront()
    return this.#outgoing.at(-1)
  }

  get size() {
    return this.#incoming.length + this.#outgoing.length
  }
}
