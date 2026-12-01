import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ArrayState from './ArrayState.vue'

it('先删除再追加保留列表顺序', async () => {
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
