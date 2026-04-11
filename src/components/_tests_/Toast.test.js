import { mount } from '@vue/test-utils'
import Toast from '@/components/Toast.vue'
import { test, expect } from 'vitest'

test('Renders the Toast component', () => {
  const wrapper = mount(Toast, {
    props: {
      message: 'Test message',
      show: true,
    },
  })
  expect(wrapper.exists()).toBe(true)
  expect(wrapper.text()).toContain('Test message')
})
