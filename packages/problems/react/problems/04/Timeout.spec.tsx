import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Timeout from './Timeout'

it('满足题面中示例的交互行为', async () => {
  render(<Timeout />)
  fireEvent.click(screen.getByRole('button', { name: /开始 800ms/ }))
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '乙' } })
  expect(await screen.findByText('乙', { exact: true })).toBeTruthy()
})
