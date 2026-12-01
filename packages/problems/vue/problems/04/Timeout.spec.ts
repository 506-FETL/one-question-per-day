import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import Timeout from './Timeout.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(Timeout, { attachTo: document.body })
  try {
    await wrapper.find('button').trigger('click')
    await wrapper.find('input').setValue('乙')
    await vi.waitFor(() => expect(wrapper.find('[aria-live]').text()).toBe('乙'))
  }
  finally {
    wrapper.unmount()
  }
})
