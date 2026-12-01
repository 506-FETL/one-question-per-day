import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import FocusRegion from './FocusRegion'

it('满足题面中示例的交互行为', async () => {
  render(<FocusRegion />)
  fireEvent.focus(screen.getByLabelText('姓氏'))
  expect(screen.getByText('区域内有焦点')).toBeTruthy()
})
