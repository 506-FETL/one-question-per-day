export function useFocus<T extends HTMLElement>() {
  const ref = (_node: T | null) => { /* TODO: 跟踪焦点进入和离开。 */ }
  return [ref, false] as const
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
