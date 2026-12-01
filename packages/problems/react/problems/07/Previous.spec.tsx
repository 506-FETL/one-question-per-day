import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Previous from './Previous'

it('满足题面中示例的交互行为', async () => {
  render(<Previous />)
  fireEvent.click(screen.getByRole('button', { name: '加 1' }))
  expect(screen.getByText('当前：1，上次：0')).toBeTruthy()
})
