import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Counter from './Counter'

it('满足题面中示例的交互行为', async () => {
  render(<Counter />)
  fireEvent.click(screen.getByRole('button', { name: '加 1' }))
  expect(screen.getByRole('status').textContent).toBe('1')
  fireEvent.click(screen.getByRole('button', { name: '减 1' }))
  expect(screen.getByRole('status').textContent).toBe('0')
})
