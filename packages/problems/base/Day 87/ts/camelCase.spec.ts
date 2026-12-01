import { expect, it } from 'vitest'
import { camelCase } from './camelCase'

it('转换单词间的连接符并保留特殊下划线', () => {
  expect(camelCase('total_order_count')).toBe('totalOrderCount')
  expect(camelCase('_raw__value_')).toBe('_raw__value_')
})
