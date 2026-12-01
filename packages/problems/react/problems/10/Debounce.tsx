import { useState } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  const [initial] = useState(() => value)
  void delay
  return initial // TODO: 在静默期结束后更新。
}

export default function DebounceExample() {
  const [value, setValue] = useState('')
  const debounced = useDebounce(value, 350)
  return (
    <section className="exercise-demo">
      <label>
        即时输入
        <input value={value} onChange={event => setValue(event.target.value)} />
      </label>
      <p aria-live="polite">
        稳定值：
        {debounced}
      </p>
    </section>
  )
}
