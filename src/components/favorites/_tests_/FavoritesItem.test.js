import { mount } from '@vue/test-utils'
import FavoritesItem from '@/components/favorites/FavoritesItem.vue'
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

describe('FavoritesItem', () => {
  const favorite = { id: 'fav-1', title: 'Weekend picks' }

  beforeEach(() => {
    userStore.clearUser()
  })

  test('renders title and emits open when the title link is clicked', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })

    const wrapper = mount(FavoritesItem, {
      props: { favorite },
    })

    wrapper.find('a.text-primary').trigger('click')

    expect(wrapper.emitted('open')).toHaveLength(1)
    expect(wrapper.emitted('open')[0][0]).toEqual(favorite)
  })

  test('shows rename and delete when viewing own profile', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'viewer-1'

    const wrapper = mount(FavoritesItem, {
      props: { favorite },
    })

    expect(wrapper.text()).toContain('rename')
    expect(wrapper.findAll('button')).toHaveLength(2)
  })

  test('hides rename and delete on another user profile', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'other-user'

    const wrapper = mount(FavoritesItem, {
      props: { favorite },
    })

    expect(wrapper.text()).not.toContain('rename')
    expect(wrapper.findAll('button')).toHaveLength(0)
  })

  test('emits rename and delete with the correct payload', () => {
    userStore.setUser({ id: 'viewer-1', name: 'Viewer', email: 'v@example.com' })
    routeState.params.id = 'viewer-1'

    const wrapper = mount(FavoritesItem, {
      props: { favorite },
    })

    wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('rename')[0][0]).toEqual(favorite)

    wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('delete')[0][0]).toBe('fav-1')
  })
})
