import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SearchBar from '@/components/SearchBar.vue'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import { getRestaurants } from '@/services/restaurants.service.js'
import { getUsers } from '@/services/users.service.js'

vi.mock('@/services/restaurants.service.js', () => ({
  getRestaurants: vi.fn(),
}))

vi.mock('@/services/users.service.js', () => ({
  getUsers: vi.fn(),
}))

const RESTAURANTS = [
  { id: 'r1', name: 'Pizza Palace' },
  { id: 'r2', name: 'Pasta Corner' },
]

const USERS = [{ id: 'u1', name: 'Paul User' }]

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/restaurant/:id', component: { template: '<div />' } },
      { path: '/user/:id', component: { template: '<div />' } },
    ],
  })
}

describe('SearchBar', () => {
  let router

  beforeEach(() => {
    router = createTestRouter()
    vi.mocked(getRestaurants).mockResolvedValue({ data: { items: RESTAURANTS } })
    vi.mocked(getUsers).mockResolvedValue({ data: { items: USERS } })
  })

  function mountSearchBar(props = {}) {
    return mount(SearchBar, {
      props: {
        searchRestaurants: true,
        searchUsers: true,
        ...props,
      },
      global: {
        plugins: [router],
      },
    })
  }

  test('renders search bar and input', async () => {
    const wrapper = mountSearchBar()

    await flushPromises()

    expect(wrapper.find('[data-testid="search-bar"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="search-input"]').exists()).toBe(true)
  })

  test('uses default Search placeholder when textHint is omitted', async () => {
    const wrapper = mountSearchBar()

    await flushPromises()

    expect(wrapper.find('[data-testid="search-input"]').attributes('placeholder')).toBe('Search')
  })

  test('uses textHint as placeholder when provided', async () => {
    const wrapper = mountSearchBar({ textHint: 'Find places' })

    await flushPromises()

    expect(wrapper.find('[data-testid="search-input"]').attributes('placeholder')).toBe(
      'Find places',
    )
  })

  test('shows matching restaurant suggestions and navigates on mousedown', async () => {
    const pushSpy = vi.spyOn(router, 'push')
    const wrapper = mountSearchBar()

    await flushPromises()

    const input = wrapper.find('[data-testid="search-input"]')
    await input.setValue('piz')
    await input.trigger('focus')

    expect(wrapper.text()).toContain('Pizza Palace')

    await wrapper
      .findAll('li')
      .find((w) => w.text().includes('Pizza Palace'))
      .trigger('mousedown')

    expect(pushSpy).toHaveBeenCalledWith({ path: '/restaurant/r1' })
    expect(wrapper.find('[data-testid="search-input"]').element.value).toBe('')
    pushSpy.mockRestore()
  })

  test('shows no results message when nothing matches', async () => {
    const wrapper = mountSearchBar()

    await flushPromises()

    const input = wrapper.find('[data-testid="search-input"]')
    await input.setValue('zzz')
    await input.trigger('focus')

    expect(wrapper.text()).toContain('No results found.')
  })

  test('only searches users when searchRestaurants is false', async () => {
    const wrapper = mountSearchBar({ searchRestaurants: false, searchUsers: true })

    await flushPromises()

    const input = wrapper.find('[data-testid="search-input"]')
    await input.setValue('pau')
    await input.trigger('focus')

    expect(wrapper.text()).toContain('Paul User')
    expect(wrapper.text()).not.toContain('Pizza Palace')
  })
})
