import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import Toggle from './Toggle.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(Toggle, { attachTo: document.body })
  try {
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('button').attributes('aria-pressed')).toBe('true')
  }
  finally {
    wrapper.unmount()
  }
})
