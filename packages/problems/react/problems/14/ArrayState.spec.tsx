import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import ArrayState from './ArrayState'

it('满足题面中示例的交互行为', async () => {
  render(<ArrayState />)
  fireEvent.click(screen.getByRole('button', { name: '删除第二项' }))
  fireEvent.click(screen.getByRole('button', { name: '添加 5' }))
  expect(screen.getByRole('status').textContent).toBe('2、9、5')
})
