import type { RequestState } from './types'
import { useState } from 'react'

export function useSWR<T>(key: string | null, fetcher: (key: string) => Promise<T>) {
  void fetcher
  return { loading: key !== null } as RequestState<T> // TODO: 读取并提交请求结果。
}

function fetchLabel(key: string) {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (key === 'error')
        reject(new Error('读取失败'))
      else
        resolve(key.toUpperCase())
    }, key === 'a' ? 450 : 150)
  })
}

export default function RequestExample() {
  const [key, setKey] = useState<string | null>('a')
  const state = useSWR(key, fetchLabel)
  return (
    <section className="exercise-demo exercise-request">
      <button type="button" aria-pressed={key === 'a'} onClick={() => setKey('a')}>查询 A</button>
      <button type="button" aria-pressed={key === 'b'} onClick={() => setKey('b')}>查询 B</button>
      <button type="button" onClick={() => setKey('error')}>模拟失败</button>
      <button type="button" onClick={() => setKey(null)}>暂停</button>
      <div className="exercise-readout">
        <span>查询结果</span>
        <p aria-live="polite" data-failed={'error' in state}>{key === null ? '已暂停' : state.loading ? '读取中' : 'error' in state ? '读取失败' : state.data}</p>
      </div>
    </section>
  )
}
