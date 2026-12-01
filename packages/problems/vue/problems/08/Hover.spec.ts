import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { nextTick } from 'vue'
import Hover from './Hover.vue'

it('进入与离开分别切换指针状态', async () => {
  const wrapper = mount(Hover, { attachTo: document.body })
  try {
    await nextTick()
    wrapper.element.dispatchEvent(new Event('pointerenter'))
    await nextTick()
    expect(wrapper.text()).toBe('已悬停')
    wrapper.element.dispatchEvent(new Event('pointerleave'))
    await nextTick()
    expect(wrapper.text()).toBe('将指针移入这里')
  }
  finally {
    wrapper.unmount()
  }
})
