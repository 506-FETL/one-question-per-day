import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import ProxyState from './ProxyState'

it('修改字段时两处读数独立更新', async () => {
  render(<ProxyState />)
  fireEvent.click(screen.getByRole('button', { name: '修改备注' }))
  expect(screen.getByRole('status', { name: '备注修订' }).textContent).toBe('1')
  expect(screen.getByRole('status', { name: '计数' }).textContent).toBe('0')
  fireEvent.click(screen.getByRole('button', { name: '计数加 1' }))
  expect(screen.getByRole('status', { name: '计数' }).textContent).toBe('1')
})
