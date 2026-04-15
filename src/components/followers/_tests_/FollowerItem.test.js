import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import FollowerItem from '@/components/followers/FollowerItem.vue'
import { describe, test, expect, beforeEach, vi } from 'vitest'

describe('FollowerItem', () => {
  let router

  const user = {
    id: 'u-1',
    name: 'Alex Person',
    handle: 'alex',
    avatar: null,
  }

  beforeEach(() => {
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: { template: '<div />' } },
        { path: '/user/:id', component: { template: '<div />' } },
      ],
    })
  })

  function mountItem(props = {}) {
    return mount(FollowerItem, {
      props: {
        user,
        ...props,
      },
      global: { plugins: [router] },
    })
  }

  test('renders name and navigates to profile on row click', async () => {
    const pushSpy = vi.spyOn(router, 'push')
    const wrapper = mountItem({ isFollowing: false, isSelf: false })

    expect(wrapper.text()).toContain('Alex Person')
    expect(wrapper.text()).toContain('@alex')

    await wrapper.find('.group').trigger('click')

    expect(pushSpy).toHaveBeenCalledWith('/user/u-1')
    pushSpy.mockRestore()
  })

  test('shows Follow when not following and not self', () => {
    const wrapper = mountItem({ isFollowing: false, isSelf: false })

    expect(wrapper.text()).toContain('Follow')
  })

  test('does not show follow controls for self', () => {
    const wrapper = mountItem({ isFollowing: false, isSelf: true })

    expect(wrapper.find('button').exists()).toBe(false)
  })

  test('emits toggle-follow when Follow is clicked', async () => {
    const wrapper = mountItem({ isFollowing: false, isSelf: false })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('toggle-follow')).toHaveLength(1)
  })
})
