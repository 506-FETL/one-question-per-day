export class FakeTimer {
  #time = 0
  #nextId = 1
  #tasks = new Map()
  now() {
    return this.#time
  }

  setTimeout(callback, delay = 0) {
    const id = this.#nextId++
    this.#tasks.set(id, { time: this.#time + Math.max(0, delay), run: callback })
    return id
  }

  clearTimeout(id) {
    this.#tasks.delete(id)
  }

  tick(milliseconds) {
    if (!Number.isFinite(milliseconds) || milliseconds < 0)
      throw new RangeError('时间增量必须为有限非负数')
    const target = this.#time + milliseconds
    while (true) {
      let next
      for (const entry of this.#tasks) {
        if (entry[1].time <= target && (!next || entry[1].time < next[1].time))
          next = entry
      }
      if (!next)
        break
      const [id, task] = next
      this.#tasks.delete(id)
      this.#time = task.time
      task.run()
    }
    this.#time = target
  }
}
