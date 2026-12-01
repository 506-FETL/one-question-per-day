import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import Request from './Request.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(Request, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    await vi.waitFor(() => expect(wrapper.find('[aria-live]').text()).toBe('B'))
  }
  finally {
    wrapper.unmount()
  }
})
