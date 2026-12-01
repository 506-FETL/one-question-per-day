import { expect, it } from 'vitest'
import { decode } from './decode'

it('按折线轨迹前进并处理单行', () => {
  expect(decode([['A', 'B', 'C'], ['D', 'E', 'F']])).toBe('AEC')
  expect(decode([['a', 'b']])).toBe('ab')
  expect(decode([])).toBe('')
})
