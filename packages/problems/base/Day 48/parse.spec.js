import { expect, it } from 'vitest'
import { parse } from './parse'

it('解析嵌套值并拒绝多余输入和尾随逗号', () => {
  expect(parse(' {"k":[-2.5,true,null,"abc"]} ')).toEqual({ k: [-2.5, true, null, 'abc'] })
  expect(() => parse('true false')).toThrow(SyntaxError)
  expect(() => parse('[1,]')).toThrow(SyntaxError)
})
