import { useState } from 'react'

export default function Counter() {
  const [count] = useState(0)
  return (
    <section className="exercise-demo exercise-counter">
      <button type="button" onClick={() => { /* TODO: 更新计数。 */ }}>减 1</button>
      <output aria-live="polite">{count}</output>
      <button type="button" onClick={() => { /* TODO: 更新计数。 */ }}>加 1</button>
    </section>
  )
}
