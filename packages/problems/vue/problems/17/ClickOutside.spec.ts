import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { nextTick } from 'vue'
import ClickOutside from './ClickOutside.vue'

it('面板内点击保持展开，外侧点击关闭', async () => {
  const wrapper = mount(ClickOutside, { attachTo: document.body })
  try {
    await nextTick()
    await wrapper.find('button').trigger('click')
    const inside = wrapper.find('section > div > p')
    await inside.trigger('click')
    expect(wrapper.find('section > div > p').exists()).toBe(true)
    wrapper.find('section > p').element.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }))
    await nextTick()
    expect(wrapper.find('section > div > p').exists()).toBe(false)
  }
  finally {
    wrapper.unmount()
  }
})
