import { expect, it } from 'vitest'
import { hexToRgba } from './hexToRgba'

it('支持缩写、透明通道并拒绝不合法输入', () => {
  expect(hexToRgba('#08f')).toBe('rgba(0, 136, 255, 1)')
  expect(hexToRgba('#f008')).toBe('rgba(255, 0, 0, 0.533)')
  expect(() => hexToRgba('#too-long')).toThrow(TypeError)
})
