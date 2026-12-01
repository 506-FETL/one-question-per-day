import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ProxyState from './ProxyState.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(ProxyState, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.find('output').text()).toBe('0')
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.find('output').text()).toBe('1')
  }
  finally {
    wrapper.unmount()
  }
})
