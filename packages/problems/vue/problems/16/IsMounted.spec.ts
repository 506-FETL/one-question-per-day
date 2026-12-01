import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import IsMounted from './IsMounted.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(IsMounted, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    await vi.waitFor(() => expect(wrapper.text()).toContain('已完成'))
  }
  finally {
    wrapper.unmount()
  }
})
