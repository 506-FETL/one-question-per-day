import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import IsMounted from './IsMounted'

it('满足题面中示例的交互行为', async () => {
  render(<IsMounted />)
  fireEvent.click(screen.getByRole('button', { name: /执行异步任务/ }))
  expect(await screen.findByRole('button', { name: /已完成/ })).toBeTruthy()
})
