import { mount, flushPromises } from '@vue/test-utils'
import FollowerList from '@/components/followers/FollowerList.vue'
import { userStore } from '@/stores/userStore.js'
import { followUser, unfollowUser } from '@/services/users.service.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('@/services/users.service.js', () => ({
  followUser: vi.fn(),
  unfollowUser: vi.fn(),
}))

describe('FollowerList', () => {
  const personA = { id: 'a1', name: 'Person A' }
  const personB = { id: 'b2', name: 'Person B' }

  beforeEach(() => {
    userStore.clearUser()
    userStore.setUser({ id: 'me', name: 'Me', email: 'me@example.com' })
    userStore.following = []
    vi.mocked(followUser).mockResolvedValue({})
    vi.mocked(unfollowUser).mockResolvedValue({})
  })

  function mountList(props = {}) {
    return mount(FollowerList, {
      props: {
        followers: [personA],
        following: [personB],
        ...props,
      },
      global: {
        stubs: {
          FollowerItem: {
            props: ['user', 'isFollowing', 'isSelf'],
            emits: ['toggle-follow'],
            template:
              '<div data-testid="follower-item" @click="$emit(\'toggle-follow\')">{{ user.name }}</div>',
          },
        },
      },
    })
  }

  test('shows follower count on the Followers tab', () => {
    const wrapper = mountList()

    expect(wrapper.text()).toContain('Followers (1)')
    expect(wrapper.text()).toContain('Following (1)')
  })

  test('switches to Following tab and lists following users', async () => {
    const wrapper = mountList()

    const tabs = wrapper.findAll('[role="tab"]')
    await tabs[1].trigger('click')

    expect(wrapper.text()).toContain('Person B')
  })

  test('shows empty copy when there are no followers', () => {
    const wrapper = mountList({ followers: [], following: [personB] })

    expect(wrapper.text()).toContain("You don't have any followers.")
  })

  test('calls follow API when toggling a non-followed user', async () => {
    const wrapper = mount(FollowerList, {
      props: {
        followers: [personA],
        following: [],
      },
      global: {
        stubs: {
          FollowerItem: {
            props: ['user', 'isFollowing', 'isSelf'],
            emits: ['toggle-follow'],
            template: '<button data-testid="f-item" @click="$emit(\'toggle-follow\')">x</button>',
          },
        },
      },
    })

    await wrapper.find('[data-testid="f-item"]').trigger('click')
    await flushPromises()

    expect(followUser).toHaveBeenCalledWith('a1')
  })
})
