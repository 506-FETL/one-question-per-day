import type { RequestState } from './types'
import { useState } from 'react'

export function useSWR<T>(key: string | null, fetcher: (key: string) => Promise<T>) {
  void fetcher
  return { loading: key !== null } as RequestState<T> // TODO: 读取并提交请求结果。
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
