import { useEffect, useEffectEvent, useState } from 'react'

export function useEffectOnce(effect: () => void | (() => void)) {
  const setup = useEffectEvent(effect)
  useEffect(() => setup(), [])
}

function ExampleChild({ log }: { log: (message: string) => void }) {
  useEffectOnce(() => {
    log('挂载')
    return () => log('清理')
  })
  return <p>子组件已挂载</p>
}

export default function EffectExample() {
  const [visible, setVisible] = useState(false)
  const [events, setEvents] = useState<string[]>([])
  return (
    <section className="exercise-demo">
      <button type="button" onClick={() => setVisible(value => !value)}>切换子组件</button>
      {visible && <ExampleChild log={message => setEvents(items => [...items, message])} />}
      <p>
        记录：
        {events.join('、')}
      </p>
    </section>
  )
}
