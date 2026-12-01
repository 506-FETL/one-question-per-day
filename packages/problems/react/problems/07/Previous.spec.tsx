import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Previous from './Previous'

it('更新后可以读到旧值零', async () => {
  render(<Previous />)
  fireEvent.click(screen.getByRole('button', { name: '加 1' }))
  expect(screen.getByText('当前：1，上次：0')).toBeTruthy()
})
