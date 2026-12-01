import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import ClickOutside from './ClickOutside'

it('面板内点击保持展开，外侧点击关闭', async () => {
  render(<ClickOutside />)
  fireEvent.click(screen.getByRole('button', { name: '打开面板' }))
  fireEvent.click(screen.getByText('这里是面板内部'))
  expect(screen.getByText('这里是面板内部')).toBeTruthy()
  fireEvent.click(screen.getByText('这里是面板外部'))
  expect(screen.queryByText('这里是面板内部')).toBeNull()
})
