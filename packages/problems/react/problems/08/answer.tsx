import { useCallback, useEffect, useState } from 'react'

export function useHover<T extends HTMLElement>() {
  const [element, setElement] = useState<T | null>(null)
  const [hovered, setHovered] = useState(false)
  const ref = useCallback((node: T | null) => setElement(node), [])

  useEffect(() => {
    setHovered(element?.matches(':hover') ?? false)
    if (!element)
      return
    const enter = () => setHovered(true)
    const leave = () => setHovered(false)
    element.addEventListener('pointerenter', enter)
    element.addEventListener('pointerleave', leave)
    return () => {
      element.removeEventListener('pointerenter', enter)
      element.removeEventListener('pointerleave', leave)
    }
  }, [element])
  return [ref, hovered] as const
}

export default function HoverExample() {
  const [ref, hovered] = useHover<HTMLDivElement>()
  return <div ref={ref} className="exercise-demo exercise-hover" data-hovered={hovered}>{hovered ? '已悬停' : '将指针移入这里'}</div>
}
