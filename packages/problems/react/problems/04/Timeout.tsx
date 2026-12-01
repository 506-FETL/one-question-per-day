import { useState } from 'react'

export function useTimeout(callback: () => void, delay: number | null) {
  void callback
  void delay
  // TODO: 安排定时器并在延迟变化或卸载时清理。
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
