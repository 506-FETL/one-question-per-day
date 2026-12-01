import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { nextTick } from 'vue'
import FocusRegion from './FocusRegion.vue'

it('聚焦子输入框时标记整个区域', async () => {
  const wrapper = mount(FocusRegion, { attachTo: document.body })
  try {
    await wrapper.find('input').trigger('focusin')
    expect(wrapper.find('output').text()).toBe('区域内有焦点')
  }
  finally {
    wrapper.unmount()
  }
})

it('组内切换保持焦点，移到外部按钮后退出', async () => {
  const wrapper = mount(FocusRegion, { attachTo: document.body })
  try {
    const [first, last] = wrapper.findAll('input')
    first.element.focus()
    last.element.focus()
    await nextTick()
    expect(wrapper.get('output').text()).toBe('区域内有焦点')
    wrapper.get('button').element.focus()
    await nextTick()
    expect(wrapper.get('output').text()).toBe('区域内无焦点')
  }
  finally {
    wrapper.unmount()
  }
})
