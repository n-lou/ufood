import { mount, flushPromises } from '@vue/test-utils'
import CreateFavorites from '@/components/favorites/CreateFavorites.vue'
import { userStore } from '@/stores/userStore.js'
import { createFavorites } from '@/services/favorites.service.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('@/services/favorites.service.js', () => ({
  createFavorites: vi.fn(),
}))

describe('CreateFavorites', () => {
  beforeEach(() => {
    userStore.clearUser()
    userStore.setUser({ id: 'user-42', name: 'Test', email: 't@example.com' })
    vi.mocked(createFavorites).mockReset()
    vi.mocked(createFavorites).mockResolvedValue({
      data: {
        id: 'new-list-id',
        name: 'Brunch spots',
        restaurants: [],
      },
    })
  })

  test('exposes openCreateModal', () => {
    const wrapper = mount(CreateFavorites, {
      global: {
        stubs: {
          FavoritesTextModal: {
            template: '<div />',
            methods: {
              showModal() {},
              closeModal() {},
            },
          },
        },
      },
    })

    expect(typeof wrapper.vm.openCreateModal).toBe('function')
  })

  test('emits created with normalized list data after a successful API call', async () => {
    const wrapper = mount(CreateFavorites, {
      global: {
        stubs: {
          FavoritesTextModal: {
            name: 'FavoritesTextModal',
            template:
              '<button type="button" data-testid="stub-confirm" @click="$emit(\'confirm\', \'Brunch spots\')">ok</button>',
            methods: {
              showModal() {},
              closeModal() {},
            },
          },
        },
      },
    })

    await wrapper.vm.openCreateModal()
    await wrapper.find('[data-testid="stub-confirm"]').trigger('click')
    await flushPromises()

    expect(createFavorites).toHaveBeenCalledWith('Brunch spots', 'user-42')
    expect(wrapper.emitted('created')).toBeTruthy()
    expect(wrapper.emitted('created')[0][0]).toEqual({
      id: 'new-list-id',
      title: 'Brunch spots',
      restaurants: [],
    })
  })
})
