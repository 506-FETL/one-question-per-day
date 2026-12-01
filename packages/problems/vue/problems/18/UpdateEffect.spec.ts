import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import UpdateEffect from './UpdateEffect.vue'

it('首次挂载跳过，修改后写入记录', async () => {
  const wrapper = mount(UpdateEffect, { attachTo: document.body })
  try {
    expect(wrapper.find('output').text()).toBe('尚无更新记录')
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('output').text()).toBe('结果已更新为 1')
  }
  finally {
    wrapper.unmount()
  }
})
