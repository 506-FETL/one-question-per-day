import { expect, it } from 'vitest'
import { stringify } from './stringify'

it('转义字符串并处理数组里的缺失值', () => {
  const value = { text: '引号 " 和换行\n', numbers: [undefined, 2, Infinity], dropped: undefined }
  expect(stringify(value)).toBe(JSON.stringify(value))
  expect(stringify(undefined)).toBeUndefined()
  expect(() => stringify(3n)).toThrow(TypeError)
})

it('共享分支可以编码，当前路径上的环会被拒绝', () => {
  const item = { value: 1 }
  expect(stringify([item, item])).toBe('[{"value":1},{"value":1}]')
  const cycle: { self?: object } = {}
  cycle.self = cycle
  expect(() => stringify(cycle)).toThrow(TypeError)
})
