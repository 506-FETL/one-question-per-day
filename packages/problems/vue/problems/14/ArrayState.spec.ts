import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ArrayState from './ArrayState.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(ArrayState, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.find('output').text()).toBe('2、9、5')
  }
  finally {
    wrapper.unmount()
  }
})
