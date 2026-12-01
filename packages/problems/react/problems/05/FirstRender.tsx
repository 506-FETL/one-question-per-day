import { useState } from 'react'

export function useIsFirstRender() {
  return true // TODO: 记录已提交的首次渲染。
}

export default function FirstRenderExample() {
  const first = useIsFirstRender()
  const [count, setCount] = useState(0)
  return (
    <section className="exercise-demo">
      <p>{first ? '首次' : '已更新'}</p>
      <button type="button" onClick={() => setCount(value => value + 1)}>
        更新（
        {count}
        ）
      </button>
    </section>
  )
}
