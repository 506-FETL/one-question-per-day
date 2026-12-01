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
  const [result, setResult] = useState<string | null>(null)
  useTimeout(() => {
    setResult(value)
    setDelay(null)
  }, delay)
  return (
    <section className="exercise-demo">
      <label>
        内容
        <input value={value} onChange={event => setValue(event.target.value)} />
      </label>
      <button type="button" disabled={delay !== null} onClick={() => setDelay(800)}>开始 800ms 计时</button>
      <button type="button" disabled={delay === null} onClick={() => setDelay(null)}>取消计时</button>
      <div className="exercise-readout">
        <span>最近抄录</span>
        <div aria-label="最近一次抄录" aria-live="polite">{result ?? '尚未记录'}</div>
      </div>
    </section>
  )
}
