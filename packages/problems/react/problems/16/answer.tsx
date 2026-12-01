import { useCallback, useEffect, useRef, useState } from 'react'

export function useIsMounted() {
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  return useCallback(() => mounted.current, [])
}

function DeferredUpdate() {
  const isMounted = useIsMounted()
  const [result, setResult] = useState('')
  function start() {
    setResult('等待中')
    setTimeout(() => {
      if (isMounted())
        setResult('已完成')
    }, 500)
  }
  return (
    <button type="button" onClick={start}>
      执行异步任务
      {result}
    </button>
  )
}

export default function MountedExample() {
  const [visible, setVisible] = useState(true)
  return (
    <section className="exercise-demo">
      <button type="button" onClick={() => setVisible(value => !value)}>切换子组件</button>
      {visible && <DeferredUpdate />}
    </section>
  )
}
