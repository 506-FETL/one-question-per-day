import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import ProxyState from './ProxyState'

it('满足题面中示例的交互行为', async () => {
  render(<ProxyState />)
  fireEvent.click(screen.getByRole('button', { name: '修改备注' }))
  expect(screen.getByRole('status').textContent).toBe('0')
  fireEvent.click(screen.getByRole('button', { name: '计数加 1' }))
  expect(screen.getByRole('status').textContent).toBe('1')
})
