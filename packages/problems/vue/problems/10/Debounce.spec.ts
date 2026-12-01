import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import Debounce from './Debounce.vue'

it('静默期结束前保留上次发布值', async () => {
  const wrapper = mount(Debounce, { attachTo: document.body })
  try {
    await wrapper.find('input').setValue('abc')
    expect(wrapper.text()).not.toContain('稳定值：abc')
    await vi.waitFor(() => expect(wrapper.text()).toContain('稳定值：abc'))
  }
  finally {
    wrapper.unmount()
  }
})
