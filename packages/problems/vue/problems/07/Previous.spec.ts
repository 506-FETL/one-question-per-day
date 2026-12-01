import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import Previous from './Previous.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(Previous, { attachTo: document.body })
  try {
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('当前：1，上次：0')
  }
  finally {
    wrapper.unmount()
  }
})
