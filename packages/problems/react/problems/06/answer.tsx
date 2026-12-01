import type { RequestState } from './types'
import { useEffect, useState } from 'react'

export function useSWR<T>(key: string | null, fetcher: (key: string) => Promise<T>) {
  const [state, setState] = useState<RequestState<T>>({ loading: key !== null })
  useEffect(() => {
    if (key === null) {
      setState({ loading: false })
      return
    }

    let active = true
    setState({ loading: true })
    Promise.resolve().then(() => fetcher(key)).then(
      (data) => {
        if (active)
          setState({ data, loading: false })
      },
      (error: unknown) => {
        if (active)
          setState({ error, loading: false })
      },
    )
    return () => {
      active = false
    }
  }, [key, fetcher])
  return state
}

function fetchLabel(key: string) {
  return new Promise<string>((resolve) => {
    setTimeout(() => resolve(key.toUpperCase()), key === 'a' ? 450 : 150)
  })
}

export default function RequestExample() {
  const [key, setKey] = useState('a')
  const { data, error, loading } = useSWR(key, fetchLabel)
  return (
    <section>
      <button type="button" onClick={() => setKey('a')}>查询 A</button>
      <button type="button" onClick={() => setKey('b')}>查询 B</button>
      <p aria-live="polite">{loading ? '读取中' : error ? '读取失败' : data}</p>
    </section>
  )
}
