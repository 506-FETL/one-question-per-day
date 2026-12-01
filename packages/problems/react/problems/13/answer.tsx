import { useCallback, useEffect, useState } from 'react'

export function useFocus<T extends HTMLElement>() {
  const [element, setElement] = useState<T | null>(null)
  const [focused, setFocused] = useState(false)
  const ref = useCallback((node: T | null) => setElement(node), [])

  useEffect(() => {
    setFocused(element?.contains(element.ownerDocument.activeElement) ?? false)
    if (!element)
      return
    const enter = () => setFocused(true)
    const leave = (event: FocusEvent) => {
      const next = event.relatedTarget
      if (!(next instanceof Node) || !element.contains(next))
        setFocused(false)
    }
    element.addEventListener('focusin', enter)
    element.addEventListener('focusout', leave)
    return () => {
      element.removeEventListener('focusin', enter)
      element.removeEventListener('focusout', leave)
    }
  }, [element])
  return [ref, focused] as const
}

export default function FocusExample() {
  const [ref, focused] = useFocus<HTMLDivElement>()
  return (
    <section className="exercise-demo">
      <div ref={ref} className="focus-fields">
        <label>
          姓氏
          <input />
        </label>
        <label>
          名字
          <input />
        </label>
      </div>
      <button type="button">移出输入区</button>
      <output aria-live="polite">{focused ? '区域内有焦点' : '区域内无焦点'}</output>
    </section>
  )
}
