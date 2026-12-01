import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { nextTick } from 'vue'
import Hover from './Hover.vue'

it('满足题面中示例的交互行为', async () => {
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
