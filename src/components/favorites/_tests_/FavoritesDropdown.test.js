import { mount } from '@vue/test-utils'
import FavoritesDropdown from '@/components/favorites/FavoritesDropdown.vue'
import { userStore } from '@/stores/userStore.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

const routeState = { params: { id: 'viewer-1' } }

vi.mock('vue-router', async (importOriginal) => {
  const mod = await importOriginal()
  return {
    ...mod,
    useRoute: () => routeState,
  }
})

describe('FavoritesDropdown', () => {
  const loadMore = vi.fn(async () => ({ nLoad: 0, nMatch: 0 }))

  beforeEach(() => {
    userStore.clearUser()
    loadMore.mockClear()
  })

  function mountDropdown(props = {}) {
    return mount(FavoritesDropdown, {
      props: {
        onLoadMore: loadMore,
        ...props,
      },
      global: {
        stubs: {
          Pagination: {
            props: ['loadMore', 'viewMoreText', 'pageSize'],
            template: '<div data-testid="pagination-stub"><slot /></div>',
          },
          FavoritesItem: {
            props: ['favorite'],
            emits: ['open', 'rename', 'delete'],
            template:
              '<div data-testid="favorites-item-stub" @click="$emit(\'open\', favorite)">{{ favorite.title }}</div>',
          },
        },
      },
    })
  }

  test('renders Favorites trigger and passes loadMore into Pagination', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'viewer-1'

    const wrapper = mountDropdown({
      favorites: [{ id: '1', title: 'List A', restaurants: [] }],
    })

    expect(wrapper.text()).toContain('Favorites')
    const pagination = wrapper.find('[data-testid="pagination-stub"]')
    expect(pagination.exists()).toBe(true)
  })

  test('emits create when "Create new favorite list" is clicked on own profile', async () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'viewer-1'

    const wrapper = mountDropdown({ favorites: [] })

    await wrapper.find('a.text-base').trigger('click')

    expect(wrapper.emitted('create')).toHaveLength(1)
  })

  test('does not offer create on another user profile', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'other-user'

    const wrapper = mountDropdown({ favorites: [] })

    expect(wrapper.text()).not.toContain('Create new favorite list')
  })

  test('shows empty state when there are no lists', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'viewer-1'

    const wrapper = mountDropdown({ favorites: [] })

    expect(wrapper.text()).toContain('No favorites lists yet')
  })
})
