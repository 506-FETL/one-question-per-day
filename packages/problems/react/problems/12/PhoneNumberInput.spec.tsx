import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import PhoneNumberInput from './PhoneNumberInput'

it('满足题面中示例的交互行为', async () => {
  render(<PhoneNumberInput />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  fireEvent.change(input, { target: { value: '416 728 9031' } })
  expect(input.value).toBe('(416)728-9031')
})
