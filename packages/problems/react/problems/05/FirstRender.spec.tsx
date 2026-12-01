import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import FirstRender from './FirstRender'

it('仅首次渲染显示首次标志', async () => {
  render(<FirstRender />)
  expect(screen.getByText('首次')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: /更新/ }))
  expect(screen.getByText('已更新')).toBeTruthy()
})
