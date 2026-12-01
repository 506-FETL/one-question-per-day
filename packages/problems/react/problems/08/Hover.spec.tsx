import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Hover from './Hover'

it('进入与离开分别切换指针状态', async () => {
  render(<Hover />)
  const region = screen.getByText('将指针移入这里')
  fireEvent.pointerEnter(region)
  expect(screen.getByText('已悬停')).toBeTruthy()
  fireEvent.pointerLeave(region)
  expect(screen.getByText('将指针移入这里')).toBeTruthy()
})
