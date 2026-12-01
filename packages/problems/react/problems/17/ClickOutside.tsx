import { useRef, useState } from 'react'

export function useClickOutside<T extends HTMLElement>(callback: (event: MouseEvent) => void) {
  void callback
  return useRef<T | null>(null) // TODO: 监听区域外的点击。
}

export default function OutsideClickExample() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false))
  return (
    <section>
      <div ref={ref}>
        <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>打开面板</button>
        {open && <p className="rounded border p-3">这里是面板内部</p>}
      </div>
      <p className="mt-4 p-4">这里是面板外部</p>
    </section>
  )
}
