import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import IsMounted from './IsMounted'

it('已挂载实例可以接收完成通知', async () => {
  render(<IsMounted />)
  fireEvent.click(screen.getByRole('button', { name: /执行异步任务/ }))
  expect(await screen.findByRole('button', { name: /已完成/ })).toBeTruthy()
})
