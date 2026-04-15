import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import { getRestaurants } from '@/services/restaurants.service.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('@/services/restaurants.service.js', () => ({
  getRestaurants: vi.fn(),
}))

describe('Home page', () => {
  let router

  beforeEach(() => {
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', name: 'Home', component: Home },
        { path: '/restaurant/:id', component: { template: '<div />' } },
      ],
    })
    vi.mocked(getRestaurants).mockResolvedValue({ data: { items: [] } })
  })

  test('renders hero title and empty state after loading', async () => {
    const wrapper = mount(Home, {
      global: {
        plugins: [router],
        stubs: {
          SearchBar: { template: '<div data-testid="search-bar-stub" />' },
          RestaurantCard: { template: '<div />' },
        },
      },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('uFood')
    expect(wrapper.text()).toContain('Find the best restaurants in your area')
    expect(wrapper.text()).toContain('No restaurants were found')
    expect(getRestaurants).toHaveBeenCalled()
  })
})
