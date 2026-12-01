import { useState } from 'react'

export function useArray<T>(initial: readonly T[]) {
  const [value] = useState(() => [...initial])
  const push = (_item: T) => { /* TODO: 追加。 */ }
  const removeByIndex = (_index: number) => { /* TODO: 删除。 */ }
  return { value, push, removeByIndex }
}

export default function ArrayExample() {
  const { value, push, removeByIndex } = useArray([2, 6, 9])
  return (
    <section className="exercise-demo exercise-array">
      <button type="button" onClick={() => push(5)}>添加 5</button>
      <button type="button" onClick={() => removeByIndex(1)}>删除第二项</button>
      <div className="exercise-readout">
        <span>当前列表</span>
        <output>{value.join('、')}</output>
      </div>
    </section>
  )
}
