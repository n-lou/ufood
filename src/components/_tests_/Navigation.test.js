import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
import { userStore } from '@/stores/userStore'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import Cookies from 'js-cookie'
import { connectGravatarByEmail } from '@/services/gravatar.service'

vi.mock('js-cookie', () => ({
  default: {
    get: vi.fn(),
    remove: vi.fn(),
    set: vi.fn(),
  },
}))

vi.mock('@/services/gravatar.service', () => ({
  connectGravatarByEmail: vi.fn(() => ({ success: true })),
  DEFAULT_AVATAR: 'https://example.com/default-avatar.png',
}))

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'Home', component: { template: '<div />' } },
      { path: '/login', name: 'Login', component: { template: '<div />' } },
      { path: '/user/:id', name: 'UserProfile', component: { template: '<div />' } },
    ],
  })
}

describe('Navigation', () => {
  let router

  beforeEach(() => {
    router = createTestRouter()
    userStore.clearUser()
    vi.mocked(Cookies.remove).mockClear()
    vi.mocked(connectGravatarByEmail).mockReset()
    vi.mocked(connectGravatarByEmail).mockReturnValue({ success: true })
  })

  function mountNavigation() {
    return mount(Navigation, {
      global: {
        plugins: [router],
        stubs: {
          SearchBar: {
            template: '<div data-testid="search-bar-stub" />',
          },
        },
      },
    })
  }

  test('renders navigation landmark and stubbed search', () => {
    const wrapper = mountNavigation()

    expect(wrapper.find('[data-testid="navigation"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="search-bar-stub"]').exists()).toBe(true)
  })

  test('shows Log in when user is not logged in', () => {
    const wrapper = mountNavigation()

    expect(userStore.isLoggedIn).toBe(false)
    expect(wrapper.find('[data-testid="user-menu"]').exists()).toBe(false)
    const loginLink = wrapper.find('a[href="/login"]')
    expect(loginLink.exists()).toBe(true)
    expect(loginLink.text()).toContain('Log in')
  })

  test('shows user menu when logged in', () => {
    userStore.setUser({ id: 'user-1', name: 'Jane Doe', email: 'jane@example.com' })

    const wrapper = mountNavigation()

    expect(wrapper.find('[data-testid="user-menu"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Jane Doe')
    expect(wrapper.text()).toContain('jane@example.com')

    const profile = wrapper
      .findAllComponents({ name: 'RouterLink' })
      .find((c) => c.text().includes('User Profile'))
    expect(profile.exists()).toBe(true)
    expect(profile.props('to')).toBe('/user/user-1')
  })

  test('logo click navigates to home', async () => {
    const pushSpy = vi.spyOn(router, 'push')
    const wrapper = mountNavigation()

    await wrapper.find('.logo').trigger('click')

    expect(pushSpy).toHaveBeenCalledWith('/')
    pushSpy.mockRestore()
  })

  test('log out clears session, removes token cookie, and navigates to Login', async () => {
    userStore.setUser({ id: 'user-1', name: 'Jane Doe', email: 'jane@example.com' })

    const pushSpy = vi.spyOn(router, 'push')
    const wrapper = mountNavigation()

    const logoutLink = wrapper
      .findAll('[data-testid="user-menu-dropdown"] a')
      .find((w) => w.text().includes('Log out'))
    expect(logoutLink.exists()).toBe(true)
    await logoutLink.trigger('click')

    expect(userStore.isLoggedIn).toBe(false)
    expect(Cookies.remove).toHaveBeenCalledWith('token')
    expect(pushSpy).toHaveBeenCalledWith({ name: 'Login' })
    pushSpy.mockRestore()
  })

  test('opens Gravatar modal and closes it on successful connect', async () => {
    userStore.setUser({ id: 'user-1', name: 'Jane Doe', email: 'jane@example.com' })

    const wrapper = mountNavigation()

    const gravatarLink = wrapper
      .findAll('[data-testid="user-menu-dropdown"] a')
      .find((w) => w.text().includes('Connect Gravatar Profile'))
    await gravatarLink.trigger('click')

    expect(wrapper.text()).toContain('Connect Gravatar Profile')
    expect(wrapper.find('input[type="email"]').exists()).toBe(true)

    await wrapper.find('.btn-primary').trigger('click')
    await flushPromises()

    expect(connectGravatarByEmail).toHaveBeenCalled()
    expect(wrapper.find('input[type="email"]').exists()).toBe(false)
  })

  test('shows Gravatar error when connect fails', async () => {
    vi.mocked(connectGravatarByEmail).mockReturnValue({
      success: false,
      error: 'Invalid email.',
    })

    userStore.setUser({ id: 'user-1', name: 'Jane Doe', email: 'jane@example.com' })

    const wrapper = mountNavigation()

    const gravatarLink = wrapper
      .findAll('[data-testid="user-menu-dropdown"] a')
      .find((w) => w.text().includes('Connect Gravatar Profile'))
    await gravatarLink.trigger('click')

    await wrapper.find('.btn-primary').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('Invalid email.')
  })
})
