import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Toggle from './Toggle'

it('满足题面中示例的交互行为', async () => {
  render(<Toggle />)
  fireEvent.click(screen.getByRole('button', { name: /通知/ }))
  expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe('true')
})
