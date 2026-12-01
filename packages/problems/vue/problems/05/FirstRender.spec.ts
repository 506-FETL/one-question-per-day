import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import FirstRender from './FirstRender.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(FirstRender, { attachTo: document.body })
  try {
    expect(wrapper.text()).toContain('首次')
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('已更新')
  }
  finally {
    wrapper.unmount()
  }
})
