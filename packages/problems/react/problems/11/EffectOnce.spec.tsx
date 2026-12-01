import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import EffectOnce from './EffectOnce'

it('显示时注册并在隐藏时清理', async () => {
  render(<EffectOnce />)
  fireEvent.click(screen.getByRole('button', { name: '切换子组件' }))
  expect(screen.getByText('记录：挂载')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: '切换子组件' }))
  expect(screen.getByText('记录：挂载、清理')).toBeTruthy()
})
