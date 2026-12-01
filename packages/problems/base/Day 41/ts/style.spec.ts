// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { $ } from './style'

it('允许连续设置常规属性和自定义属性', () => {
  const element = document.createElement('div')
  const wrapped = $(element)
  expect(wrapped.css('color', 'navy').css('--gap', '8px')).toBe(wrapped)
  expect(element.style.color).toBe('navy')
  expect(element.style.getPropertyValue('--gap')).toBe('8px')
})

it('各个包装器只更新绑定的节点', () => {
  const first = document.createElement('div')
  const second = document.createElement('div')
  $(first).css('--gap', '4px')
  $(second).css('--gap', '12px')
  expect(first.style.getPropertyValue('--gap')).toBe('4px')
  expect(second.style.getPropertyValue('--gap')).toBe('12px')
})
