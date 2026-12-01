import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import FocusRegion from './FocusRegion'

it('聚焦子输入框时标记整个区域', async () => {
  render(<FocusRegion />)
  fireEvent.focus(screen.getByLabelText('姓氏'))
  expect(screen.getByText('区域内有焦点')).toBeTruthy()
})

it('组内切换保持焦点，移到外部按钮后退出', () => {
  render(<FocusRegion />)
  const first = screen.getByLabelText('姓氏')
  const last = screen.getByLabelText('名字')
  act(() => first.focus())
  act(() => last.focus())
  expect(screen.getByRole('status').textContent).toBe('区域内有焦点')
  act(() => screen.getByRole('button', { name: '移出输入区' }).focus())
  expect(screen.getByRole('status').textContent).toBe('区域内无焦点')
})
