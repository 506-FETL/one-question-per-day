import { expect, it } from 'vitest'
import { camelCase } from './camelCase'

it('转换单词间的连接符并保留特殊下划线', () => {
  expect(camelCase('total_order_count')).toBe('totalOrderCount')
  expect(camelCase('_raw__value_')).toBe('_raw__value_')
})

it('只处理连接数字或小写词与下一小写词的单下划线', () => {
  expect(camelCase('v2_name')).toBe('v2Name')
  expect(camelCase('raw_ID')).toBe('raw_ID')
})
