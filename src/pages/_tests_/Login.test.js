import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import Login from '@/pages/Login.vue'
import { userStore } from '@/stores/userStore'
import { login } from '@/services/auth.service.js'
import Cookies from 'js-cookie'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('@/services/auth.service.js', () => ({
  login: vi.fn(),
  register: vi.fn(),
}))

vi.mock('js-cookie', () => ({
  default: {
    get: vi.fn(),
    set: vi.fn(),
    remove: vi.fn(),
  },
}))

function createLoginRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'Home', component: { template: '<div />' } },
      { path: '/login', name: 'Login', component: Login },
    ],
  })
}

describe('Login page', () => {
  let router

  beforeEach(() => {
    router = createLoginRouter()
    userStore.clearUser()
    vi.mocked(login).mockReset()
    vi.mocked(Cookies.set).mockClear()
  })

  function mountLogin() {
    return mount(Login, {
      global: {
        plugins: [router],
        stubs: {
          CircleCheck: { template: '<span />' },
        },
      },
    })
  }

  test('shows login copy when not authenticated', () => {
    const wrapper = mountLogin()

    expect(wrapper.text()).toContain('Please log in to continue')
    expect(wrapper.text()).toContain('Log in')
  })

  test('switches to register mode when the link is used', async () => {
    const wrapper = mountLogin()

    await wrapper.find('a.text-primary').trigger('click')

    expect(wrapper.text()).toContain('Create an account to get started')
    expect(wrapper.text()).toContain('Register')
  })

  test('submits login, stores token, and navigates to Home', async () => {
    vi.mocked(login).mockResolvedValue({
      data: {
        token: 'jwt-token',
        id: 'user-1',
        name: 'Alex',
        email: 'alex@example.com',
      },
    })

    const pushSpy = vi.spyOn(router, 'push')
    const wrapper = mountLogin()

    const inputs = wrapper.findAll('input')
    await inputs[0].setValue('alex@example.com')
    await inputs[1].setValue('secret12')

    await wrapper.find('button.btn-primary').trigger('click')
    await flushPromises()

    expect(login).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'alex@example.com',
        password: 'secret12',
      }),
    )
    expect(Cookies.set).toHaveBeenCalledWith(
      'token',
      'jwt-token',
      expect.objectContaining({ expires: 7 }),
    )
    expect(userStore.isLoggedIn).toBe(true)
    expect(pushSpy).toHaveBeenCalledWith({ name: 'Home' })
    pushSpy.mockRestore()
  })

  test('shows logged-in panel when the store already has a session', () => {
    userStore.setUser({
      id: 'user-1',
      name: 'Alex',
      email: 'alex@example.com',
    })

    const wrapper = mountLogin()

    expect(wrapper.text()).toContain('You are currently logged in.')
    expect(wrapper.text()).toContain('Continue as Alex')
  })
})
