import { expect, it } from 'vitest'
import { subtractDigits } from './subtractDigits'

it('连续借位并移除前导零', () => {
  expect(subtractDigits('10000000000000000', '2')).toBe('9999999999999998')
  expect(subtractDigits('0024', '24')).toBe('0')
})
