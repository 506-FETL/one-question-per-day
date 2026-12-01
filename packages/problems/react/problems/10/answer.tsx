import { useEffect, useState } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(() => value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(() => value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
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
