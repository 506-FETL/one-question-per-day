import { expect, it } from 'vitest'
import { addDigits } from './addDigits'

it('跨多位进位并处理前导零', () => {
  expect(addDigits('9999999999999999', '1')).toBe('10000000000000000')
  expect(addDigits('000', '00')).toBe('0')
})
