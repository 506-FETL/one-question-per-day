import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import UpdateEffect from './UpdateEffect'

it('满足题面中示例的交互行为', async () => {
  render(<UpdateEffect />)
  expect(screen.getByRole('status').textContent).toBe('')
  fireEvent.click(screen.getByRole('button', { name: '加 1' }))
  expect(screen.getByRole('status').textContent).toBe('结果已更新为 1')
})
