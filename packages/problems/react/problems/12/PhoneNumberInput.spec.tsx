import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import PhoneNumberInput from './PhoneNumberInput'

it('粘贴带空格号码后就地格式化', async () => {
  render(<PhoneNumberInput />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  fireEvent.change(input, { target: { value: '416 728 9031' } })
  expect(input.value).toBe('(416)728-9031')
})

it('退格跨过第七位和第四位时移除多余分隔符', () => {
  render(<PhoneNumberInput />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  for (const [typed, expected] of [['1234567', '(123)456-7'], ['(123)456-', '(123)456'], ['(123)', '123']]) {
    fireEvent.change(input, { target: { value: typed } })
    expect(input.value).toBe(expected)
  }
})
