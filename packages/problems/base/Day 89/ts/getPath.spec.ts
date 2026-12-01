import { expect, it } from 'vitest'
import { getPath } from './getPath'

it('不存在时使用默认值，保留已存在的空值', () => {
  const profile = { seats: [{ name: '', age: 0, tag: null }] }
  expect(getPath(profile, 'seats[0].age', 99)).toBe(0)
  expect(getPath(profile, ['seats', 0, 'tag'], '未知')).toBeNull()
  expect(getPath(profile, 'seats[2].age', 99)).toBe(99)
})

it('键数组可以取出本身带点的属性名', () => {
  const data = { 'user.name': '', 'user': { name: '甲' } }
  expect(getPath(data, ['user.name'], '缺失')).toBe('')
  expect(getPath(data, 'user.name')).toBe('甲')
})
