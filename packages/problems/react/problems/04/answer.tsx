import { useEffect, useEffectEvent, useState } from 'react'

export function useTimeout(callback: () => void, delay: number | null) {
  const invoke = useEffectEvent(callback)
  useEffect(() => {
    if (delay === null)
      return
    const timer = setTimeout(() => invoke(), delay)
    return () => clearTimeout(timer)
  }, [delay])
}

export default function TimeoutExample() {
  const [value, setValue] = useState('甲')
  const [delay, setDelay] = useState<number | null>(null)
  const [result, setResult] = useState('')
  useTimeout(() => {
    setResult(value)
    setDelay(null)
  }, delay)
  return (
    <section className="space-y-3">
      <label>
        内容
        <input value={value} onChange={event => setValue(event.target.value)} />
      </label>
      <button type="button" onClick={() => setDelay(800)}>开始 800ms 计时</button>
      <div aria-live="polite">{result}</div>
    </section>
  )
}
