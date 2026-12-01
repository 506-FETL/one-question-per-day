import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import UpdateEffect from './UpdateEffect'

it('首次挂载跳过，修改后写入记录', async () => {
  render(<UpdateEffect />)
  expect(screen.getByRole('status').textContent).toBe('尚无更新记录')
  fireEvent.click(screen.getByRole('button', { name: '加 1' }))
  expect(screen.getByRole('status').textContent).toBe('结果已更新为 1')
})
