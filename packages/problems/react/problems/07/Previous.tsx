import { useState } from 'react'

export function usePrevious<T>(value: T) {
  void value
  return undefined as T | undefined // TODO: 保留上一次不同的值。
}

export default function PreviousExample() {
  const [count, setCount] = useState(0)
  const previous = usePrevious(count)
  return (
    <section className="exercise-demo">
      <button type="button" onClick={() => setCount(value => value + 1)}>加 1</button>
      <p>
        当前：
        {count}
        ，上次：
        {previous ?? '无'}
      </p>
    </section>
  )
}
