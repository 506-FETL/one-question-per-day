import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <section className="space-x-3">
      <button type="button" onClick={() => setCount(value => value - 1)}>减 1</button>
      <output aria-live="polite">{count}</output>
      <button type="button" onClick={() => setCount(value => value + 1)}>加 1</button>
    </section>
  )
}
