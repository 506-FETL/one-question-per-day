import type { DependencyList } from 'react'
import { useState } from 'react'

export function useUpdateEffect(effect: () => void | (() => void), dependencies: DependencyList) {
  void effect
  void dependencies
  // TODO: 记录首次依赖，之后仅在依赖变化时执行。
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
