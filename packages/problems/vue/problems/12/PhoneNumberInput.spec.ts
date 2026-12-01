import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import PhoneNumberInput from './PhoneNumberInput.vue'

it('满足题面中示例的交互行为', async () => {
  const wrapper = mount(PhoneNumberInput, { attachTo: document.body })
  try {
    await wrapper.find('input').setValue('416 728 9031')
    expect(wrapper.find('input').element.value).toBe('(416)728-9031')
  }
  finally {
    wrapper.unmount()
  }
})
