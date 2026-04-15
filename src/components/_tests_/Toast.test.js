import { mount } from '@vue/test-utils'
import Toast from '@/components/Toast.vue'
import { describe, test, expect } from 'vitest'

const mountToast = (props = {}, options = {}) => {
  const { global: userGlobal = {}, ...rest } = options
  return mount(Toast, {
    props,
    ...rest,
    global: {
      stubs: {
        Transition: {
          template: '<div><slot /></div>',
        },
        ...userGlobal.stubs,
      },
      ...userGlobal,
    },
  })
}

describe('Toast', () => {
  test('renders message and alert role when show is true', () => {
    const wrapper = mountToast({
      message: 'Network error',
      show: true,
    })

    const toast = wrapper.find('[data-testid="toast"]')
    expect(toast.exists()).toBe(true)
    expect(toast.attributes('role')).toBe('alert')
    expect(toast.text()).toContain('Network error')
  })

  test('does not render toast in the DOM when show is false', () => {
    const wrapper = mountToast({
      message: 'Message',
      show: false,
    })

    expect(wrapper.find('[data-testid="toast"]').exists()).toBe(false)
  })

  test('renders close button when dismissible is true', () => {
    const wrapper = mountToast({
      message: 'Info',
      show: true,
      dismissible: true,
    })

    expect(wrapper.find('button[aria-label="Close"]').exists()).toBe(true)
  })

  test('hides close button when dismissible is false', () => {
    const wrapper = mountToast({
      message: 'Info',
      show: true,
      dismissible: false,
    })

    expect(wrapper.find('button[aria-label="Close"]').exists()).toBe(false)
  })

  test('emits close and hides toast when close is clicked', async () => {
    const wrapper = mountToast({
      message: 'Dismiss me',
      show: true,
    })

    await wrapper.find('button[aria-label="Close"]').trigger('click')

    expect(wrapper.emitted('close')).toBeTruthy()
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.find('[data-testid="toast"]').exists()).toBe(false)
  })

  test('shows toast when show changes from false to true', async () => {
    const wrapper = mountToast({
      message: 'Async',
      show: false,
    })

    expect(wrapper.find('[data-testid="toast"]').exists()).toBe(false)

    await wrapper.setProps({ show: true })

    expect(wrapper.find('[data-testid="toast"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Async')
  })

  test('shows toast when message becomes non-empty while show is false', async () => {
    const wrapper = mountToast({
      message: '',
      show: false,
    })

    await wrapper.setProps({ message: 'New error' })

    expect(wrapper.find('[data-testid="toast"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('New error')
  })
})
