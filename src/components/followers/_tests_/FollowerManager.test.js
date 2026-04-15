import { mount } from '@vue/test-utils'
import FollowerManager from '@/components/followers/FollowerManager.vue'
import { describe, test, expect } from 'vitest'

describe('FollowerManager', () => {
  test('exposes openFollowerModal', () => {
    const wrapper = mount(FollowerManager, {
      props: {
        followers: [],
        following: [],
      },
      global: {
        stubs: {
          FollowerList: {
            template: '<div data-testid="follower-list-stub" />',
          },
        },
      },
    })

    expect(typeof wrapper.vm.openFollowerModal).toBe('function')
  })

  test('renders Network header and stubbed list', () => {
    const wrapper = mount(FollowerManager, {
      props: {
        followers: [{ id: '1', name: 'A' }],
        following: [],
      },
      global: {
        stubs: {
          FollowerList: {
            template: '<div data-testid="follower-list-stub" />',
          },
        },
      },
    })

    expect(wrapper.text()).toContain('Network')
    expect(wrapper.find('[data-testid="follower-list-stub"]').exists()).toBe(true)
  })
})
