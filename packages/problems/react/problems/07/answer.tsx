import { useEffect, useRef, useState } from 'react'

export function usePrevious<T>(value: T) {
  const history = useRef<{ value: T, previous?: T } | undefined>(undefined)
  const previous = history.current && (Object.is(value, history.current.value)
    ? history.current.previous
    : history.current.value)

  useEffect(() => {
    if (!history.current || !Object.is(history.current.value, value))
      history.current = { value, previous: history.current?.value }
  }, [value])
  return previous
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
