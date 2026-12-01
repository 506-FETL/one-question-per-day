import { useCallback, useState } from 'react'

export function useToggle(initial = false) {
  const [enabled, setEnabled] = useState(initial)
  const toggle = useCallback(() => setEnabled(value => !value), [])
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
