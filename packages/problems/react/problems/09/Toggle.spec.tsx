import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Toggle from './Toggle'

it('切换通知时同步按钮的按下状态', async () => {
  render(<Toggle />)
  fireEvent.click(screen.getByRole('button', { name: /通知/ }))
  expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe('true')
})
