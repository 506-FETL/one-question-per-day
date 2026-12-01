import { describe, expect, it } from 'vitest'
import reverseString from './reverseString'

describe('day26 reverseString', () => {
  it('应反转单词顺序', () => {
    const str = 'she ming cong'
    expect(reverseString(str)).toBe('cong ming she')
  })

  it('空字符串应返回空字符串', () => {
    const str = ''
    expect(reverseString(str)).toBe('')
  })

  it('只含一个单词时应返回原字符串', () => {
    const str = 'ab'
    expect(reverseString(str)).toBe('ab')
  })

  it('应反转长度不同的单词', () => {
    const str = 'aa bddd caaaa'
    expect(reverseString(str)).toBe('caaaa dddb aa')
  })

  it('应该去除多余的空格', () => {
    const str = ' a   b   c '
    expect(reverseString(str)).toBe('c b a')
  })
})
