import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ProxyState from './ProxyState.vue'

it('修改字段时两处读数独立更新', async () => {
  const wrapper = mount(ProxyState, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.get('output[aria-label="备注修订"]').text()).toBe('1')
    expect(wrapper.get('output[aria-label="计数"]').text()).toBe('0')
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.get('output[aria-label="计数"]').text()).toBe('1')
  }
  finally {
    wrapper.unmount()
  }
})
