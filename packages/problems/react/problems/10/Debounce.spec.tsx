import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Debounce from './Debounce'

it('满足题面中示例的交互行为', async () => {
  render(<Debounce />)
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'abc' } })
  expect(screen.queryByText('稳定值：abc')).toBeNull()
  expect(await screen.findByText('稳定值：abc')).toBeTruthy()
})
