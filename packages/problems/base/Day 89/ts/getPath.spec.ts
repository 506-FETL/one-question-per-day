import { expect, it } from 'vitest'
import { getPath } from './getPath'

it('不存在时使用默认值，保留已存在的空值', () => {
  const profile = { seats: [{ name: '', age: 0, tag: null }] }
  expect(getPath(profile, 'seats[0].age', 99)).toBe(0)
  expect(getPath(profile, ['seats', 0, 'tag'], '未知')).toBeNull()
  expect(getPath(profile, 'seats[2].age', 99)).toBe(99)
})
