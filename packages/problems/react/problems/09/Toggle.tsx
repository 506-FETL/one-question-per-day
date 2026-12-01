import { useState } from 'react'

export function useToggle(initial = false) {
  const [enabled] = useState(initial)
  const toggle = () => { /* TODO: 反转当前状态。 */ }
  return [enabled, toggle] as const
}

export default function ToggleExample() {
  const [enabled, toggle] = useToggle()
  return (
    <section className="exercise-demo exercise-toggle">
      <button type="button" aria-pressed={enabled} onClick={toggle}>
        通知（
        {enabled ? '开' : '关'}
        ）
      </button>
    </section>
  )
}
