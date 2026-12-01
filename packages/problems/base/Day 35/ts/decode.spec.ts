import { expect, it } from 'vitest'
import { decode } from './decode'

it('按折线轨迹前进并处理单行', () => {
  expect(decode([['A', 'B', 'C'], ['D', 'E', 'F']])).toBe('AEC')
  expect(decode([['a', 'b']])).toBe('ab')
  expect(decode([])).toBe('')
})

it('只有一列时只读取左上角', () => {
  expect(decode([['甲'], ['乙'], ['丙']])).toBe('甲')
})
