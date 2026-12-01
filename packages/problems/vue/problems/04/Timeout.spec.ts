import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import Timeout from './Timeout.vue'

it('到期抄录最新输入', async () => {
  const wrapper = mount(Timeout, { attachTo: document.body })
  try {
    await wrapper.find('button').trigger('click')
    await wrapper.find('input').setValue('乙')
    await vi.waitFor(() => expect(wrapper.find('[aria-live]').text()).toBe('乙'))
  }
  finally {
    wrapper.unmount()
  }
})

it('取消后不提交待抄录的内容', async () => {
  vi.useFakeTimers()
  const wrapper = mount(Timeout)
  try {
    const [start, cancel] = wrapper.findAll('button')
    await start.trigger('click')
    await wrapper.get('input').setValue('丙')
    await cancel.trigger('click')
    vi.advanceTimersByTime(800)
    await nextTick()
    expect(wrapper.get('[aria-live]').text()).toBe('尚未记录')
  }
  finally {
    wrapper.unmount()
    vi.useRealTimers()
  }
})
