import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import PhoneNumberInput from './PhoneNumberInput.vue'

it('粘贴带空格号码后就地格式化', async () => {
  const wrapper = mount(PhoneNumberInput, { attachTo: document.body })
  try {
    await wrapper.find('input').setValue('416 728 9031')
    expect(wrapper.find('input').element.value).toBe('(416)728-9031')
  }
  finally {
    wrapper.unmount()
  }
})

it('退格跨过第七位和第四位时移除多余分隔符', async () => {
  const wrapper = mount(PhoneNumberInput)
  try {
    const input = wrapper.get('input')
    for (const [typed, expected] of [['1234567', '(123)456-7'], ['(123)456-', '(123)456'], ['(123)', '123']]) {
      await input.setValue(typed)
      expect(input.element.value).toBe(expected)
    }
  }
  finally {
    wrapper.unmount()
  }
})
