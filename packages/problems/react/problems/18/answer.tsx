import type { DependencyList } from 'react'
import { useEffect, useEffectEvent, useRef, useState } from 'react'

export function useUpdateEffect(effect: () => void | (() => void), dependencies: DependencyList) {
  const previous = useRef<DependencyList | undefined>(undefined)
  const invoke = useEffectEvent(effect)
  useEffect(() => {
    const older = previous.current
    previous.current = dependencies
    if (older && (older.length !== dependencies.length
      || dependencies.some((value, index) => !Object.is(value, older[index])))) {
      return invoke()
    }
  // The caller supplies this hook's dependency list.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)
}

export default function UpdateEffectExample() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')
  useUpdateEffect(() => {
    setMessage(`结果已更新为 ${count}`)
  }, [count])
  return (
    <section className="exercise-demo">
      <button type="button" onClick={() => setCount(value => value + 1)}>加 1</button>
      <span>
        当前数量：
        {count}
      </span>
      <output>{message || '尚无更新记录'}</output>
    </section>
  )
}
