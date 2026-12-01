import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Request from './Request'

it('满足题面中示例的交互行为', async () => {
  render(<Request />)
  fireEvent.click(screen.getByRole('button', { name: '查询 B' }))
  expect(await screen.findByText('B', { exact: true })).toBeTruthy()
})
