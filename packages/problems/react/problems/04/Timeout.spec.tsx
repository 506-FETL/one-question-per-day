import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import Timeout from './Timeout'

it('到期抄录最新输入', async () => {
  render(<Timeout />)
  fireEvent.click(screen.getByRole('button', { name: /开始 800ms/ }))
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '乙' } })
  expect(await screen.findByText('乙', { exact: true })).toBeTruthy()
})

it('取消后不提交待抄录的内容', () => {
  vi.useFakeTimers()
  try {
    render(<Timeout />)
    fireEvent.click(screen.getByRole('button', { name: /开始 800ms/ }))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '丙' } })
    fireEvent.click(screen.getByRole('button', { name: '取消计时' }))
    act(() => {
      vi.advanceTimersByTime(800)
    })
    expect(screen.getByLabelText('最近一次抄录').textContent).toBe('尚未记录')
  }
  finally {
    vi.useRealTimers()
  }
})
