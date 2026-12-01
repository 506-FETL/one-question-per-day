import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import FocusRegion from './FocusRegion.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(FocusRegion, { attachTo: document.body })
  try {
    await wrapper.find('input').trigger('focusin')
    expect(wrapper.find('output').text()).toBe('区域内有焦点')
  }
  finally {
    wrapper.unmount()
  }
})
