import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import User from '@/pages/User.vue'
import { userStore } from '@/stores/userStore'
import { getRestaurants } from '@/services/restaurants.service.js'
import { getUser, getRestaurantVisitsForUser } from '@/services/users.service.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('@/services/restaurants.service.js', () => ({
  getRestaurants: vi.fn(),
}))

vi.mock('@/services/users.service.js', async (importOriginal) => {
  const mod = await importOriginal()
  return {
    ...mod,
    getUser: vi.fn(),
    getRestaurantVisitsForUser: vi.fn(),
  }
})

describe('User page', () => {
  let router

  beforeEach(() => {
    userStore.clearUser()
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: { template: '<div />' } },
        { path: '/user/:id', name: 'User', component: User },
      ],
    })

    vi.mocked(getRestaurants).mockResolvedValue({ data: { items: [] } })
    vi.mocked(getRestaurantVisitsForUser).mockResolvedValue({ data: { items: [] } })
    vi.mocked(getUser).mockImplementation((id) =>
      Promise.resolve({
        data: {
          id,
          name: 'Jordan Test',
          rating: 120,
          followers: [],
          following: [],
        },
      }),
    )
  })

  test('shows profile name after user data loads', async () => {
    await router.push('/user/profile-1')

    const wrapper = mount(User, {
      global: {
        plugins: [router],
        stubs: {
          RestaurantCard: { template: '<div />' },
          FavoritesManager: { template: '<div data-testid="favorites-stub" />' },
          FollowerManager: { template: '<div />' },
          ModalAddVisit: { template: '<div />' },
        },
      },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('Jordan Test')
    expect(wrapper.text()).toContain('120pts')
  })
})
