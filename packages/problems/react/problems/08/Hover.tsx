export function useHover<T extends HTMLElement>() {
  const ref = (_node: T | null) => { /* TODO: 安装监听。 */ }
  return [ref, false] as const
}

export default function HoverExample() {
  const [ref, hovered] = useHover<HTMLDivElement>()
  return <div ref={ref} className="exercise-demo exercise-hover" data-hovered={hovered}>{hovered ? '已悬停' : '将指针移入这里'}</div>
}
