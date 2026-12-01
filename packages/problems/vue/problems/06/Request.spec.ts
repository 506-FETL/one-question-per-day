import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import Request from './Request.vue'

it('查询 B 提前完成后保留最近一次查询结果', async () => {
  const wrapper = mount(Request, { attachTo: document.body })
  try {
    await wrapper.findAll('button')[1].trigger('click')
    await vi.waitFor(() => expect(wrapper.find('[aria-live]').text()).toBe('B'))
  }
  finally {
    wrapper.unmount()
  }
})

it('切换资源后丢弃迟到响应，暂停后丢弃未完成请求', async () => {
  vi.useFakeTimers()
  const wrapper = mount(Request)
  try {
    const [a, b, fail, pause] = wrapper.findAll('button')
    await b.trigger('click')
    await vi.advanceTimersByTimeAsync(500)
    expect(wrapper.get('[aria-live]').text()).toBe('B')
    await fail.trigger('click')
    await vi.advanceTimersByTimeAsync(200)
    expect(wrapper.get('[aria-live]').text()).toBe('读取失败')
    await a.trigger('click')
    await pause.trigger('click')
    await vi.advanceTimersByTimeAsync(500)
    expect(wrapper.get('[aria-live]').text()).toBe('已暂停')
  }
  finally {
    wrapper.unmount()
    vi.useRealTimers()
  }
})
