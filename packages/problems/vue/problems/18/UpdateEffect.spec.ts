import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import UpdateEffect from './UpdateEffect.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(UpdateEffect, { attachTo: document.body })
  try {
    expect(wrapper.find('output').text()).toBe('')
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('output').text()).toBe('结果已更新为 1')
  }
  finally {
    wrapper.unmount()
  }
})
