import { useEffect, useEffectEvent, useRef, useState } from 'react'

export function useClickOutside<T extends HTMLElement>(callback: (event: MouseEvent) => void) {
  const ref = useRef<T | null>(null)
  const onOutside = useEffectEvent(callback)
  useEffect(() => {
    const owner = ref.current?.ownerDocument
    if (!owner)
      return
    function handle(event: MouseEvent) {
      const element = ref.current
      if (element && !event.composedPath().includes(element))
        onOutside(event)
    }
    owner.addEventListener('click', handle, true)
    return () => owner.removeEventListener('click', handle, true)
  }, [])
  return ref
}

export default function OutsideClickExample() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false))
  return (
    <section className="exercise-demo">
      <div ref={ref} className="inside-target">
        <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>打开面板</button>
        {open && <p>这里是面板内部</p>}
      </div>
      <p className="outside-target">这里是面板外部</p>
    </section>
  )
}
