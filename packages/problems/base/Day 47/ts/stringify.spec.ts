import { expect, it } from 'vitest'
import { stringify } from './stringify'

it('转义字符串并处理数组里的缺失值', () => {
  const value = { text: '引号 " 和换行\n', numbers: [undefined, 2, Infinity], dropped: undefined }
  expect(stringify(value)).toBe(JSON.stringify(value))
  expect(stringify(undefined)).toBeUndefined()
  expect(() => stringify(3n)).toThrow(TypeError)
})
