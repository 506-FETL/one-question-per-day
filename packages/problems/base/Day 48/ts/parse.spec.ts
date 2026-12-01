import { expect, it } from 'vitest'
import { parse } from './parse'

it('解析嵌套值并拒绝多余输入和尾随逗号', () => {
  expect(parse(' {"k":[-2.5,true,null,"abc"]} ')).toEqual({ k: [-2.5, true, null, 'abc'] })
  expect(() => parse('true false')).toThrow(SyntaxError)
  expect(() => parse('[1,]')).toThrow(SyntaxError)
})

it('换行转义和特殊键均按 JSON 文本处理', () => {
  expect(parse('"a\\nb"')).toBe('a\nb')
  const data = parse('{"__proto__":3}')
  expect(Object.hasOwn(data as object, '__proto__')).toBe(true)
  expect(Object.getPrototypeOf(data)).toBe(Object.prototype)
})
