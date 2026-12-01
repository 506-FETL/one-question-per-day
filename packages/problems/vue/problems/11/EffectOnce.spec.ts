import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import EffectOnce from './EffectOnce.vue'

it('显示时注册并在隐藏时清理', async () => {
  const wrapper = mount(EffectOnce, { attachTo: document.body })
  try {
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('记录：挂载')
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('记录：挂载、清理')
  }
  finally {
    wrapper.unmount()
  }
})
