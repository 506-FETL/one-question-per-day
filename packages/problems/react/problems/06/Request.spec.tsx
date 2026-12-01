import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import Request from './Request'

it('查询 B 提前完成后保留最近一次查询结果', async () => {
  render(<Request />)
  fireEvent.click(screen.getByRole('button', { name: '查询 B' }))
  expect(await screen.findByText('B', { exact: true })).toBeTruthy()
})

it('切换资源后丢弃迟到响应，暂停后丢弃未完成请求', async () => {
  vi.useFakeTimers()
  try {
    render(<Request />)
    await act(async () => {
      await Promise.resolve()
    })
    fireEvent.click(screen.getByRole('button', { name: '查询 B' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500)
    })
    expect(screen.getByText('B', { exact: true })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '模拟失败' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(200)
    })
    expect(screen.getByText('读取失败')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '查询 A' }))
    fireEvent.click(screen.getByRole('button', { name: '暂停' }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500)
    })
    expect(screen.getByText('已暂停')).toBeTruthy()
  }
  finally {
    vi.useRealTimers()
  }
})
