import { expect, it } from 'vitest'
import { excludeItems } from './excludeItems'

it('按任意一条条件过滤，并保持输入不变', () => {
  const rows = [
    { category: 'tool', state: 'active' },
    { category: 'device', state: 'hidden' },
    { category: 'device', state: 'active' },
  ]
  expect(excludeItems(rows, [
    { k: 'category', v: 'tool' },
    { k: 'state', v: 'hidden' },
  ])).toEqual([rows[2]])
  expect(excludeItems(rows, [])).toEqual(rows)
  expect(rows).toHaveLength(3)
})

it('内容相同的对象值只按引用匹配', () => {
  const tag = { id: 7 }
  const rows = [{ tag }, { tag: { id: 7 } }]
  const result = excludeItems(rows, [{ k: 'tag', v: tag }])
  expect(result).toHaveLength(1)
  expect(result[0]).toBe(rows[1])
})
