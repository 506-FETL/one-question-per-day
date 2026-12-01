import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import IsMounted from './IsMounted.vue'

it('已挂载实例可以接收完成通知', async () => {
  const wrapper = mount(IsMounted, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    await vi.waitFor(() => expect(wrapper.text()).toContain('已完成'))
  }
  finally {
    wrapper.unmount()
  }
})
