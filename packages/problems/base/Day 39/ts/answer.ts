export class Queue<T> {
  #incoming: T[] = []
  #outgoing: T[] = []

  #prepareFront() {
    if (!this.#outgoing.length) {
      while (this.#incoming.length)
        this.#outgoing.push(this.#incoming.pop() as T)
    }
  }

  enqueue(value: T) {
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
