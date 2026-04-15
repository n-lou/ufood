import { mount } from '@vue/test-utils'
import ErrorMsg from '@/components/login/ErrorMsg.vue'
import { describe, test, expect } from 'vitest'

describe('ErrorMsg', () => {
  test('renders slot content with error styling', () => {
    const wrapper = mount(ErrorMsg, {
      slots: {
        default: 'Passwords do not match.',
      },
    })

    const span = wrapper.find('span.label-text-alt')
    expect(span.exists()).toBe(true)
    expect(span.classes()).toContain('text-error')
    expect(span.text()).toBe('Passwords do not match.')
  })
})
