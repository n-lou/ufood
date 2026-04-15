import { mount, flushPromises } from '@vue/test-utils'
import Pagination from '@/components/Pagination.vue'
import { describe, test, expect, vi } from 'vitest'

describe('Pagination', () => {
  test('renders root and default slot content', async () => {
    const loadMore = vi.fn(async () => ({ nMatch: 1, nLoad: 0 }))

    const wrapper = mount(Pagination, {
      props: { loadMore },
      slots: {
        default: '<p data-testid="slot-content">Slot body</p>',
      },
    })

    await flushPromises()

    expect(wrapper.find('[data-testid="pagination"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="slot-content"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Slot body')
  })

  test('calls loadMore on mount until lastLoadCount is zero', async () => {
    const loadMore = vi.fn(async () => ({ nMatch: 1, nLoad: 0 }))

    mount(Pagination, {
      props: { loadMore, pageSize: 1 },
    })

    await flushPromises()

    expect(loadMore).toHaveBeenCalled()
    expect(loadMore.mock.calls[0]).toEqual([0, 1])
  })

  test('hides load button when the first batch returns nLoad 0', async () => {
    const loadMore = vi.fn(async () => ({ nMatch: 1, nLoad: 0 }))

    const wrapper = mount(Pagination, {
      props: { loadMore, pageSize: 1 },
    })

    await flushPromises()

    expect(wrapper.find('button').exists()).toBe(false)
  })

  test('shows load button with custom viewMoreText when more data may load', async () => {
    const loadMore = vi.fn(async () => ({ nMatch: 1, nLoad: 1 }))

    const wrapper = mount(Pagination, {
      props: {
        loadMore,
        pageSize: 1,
        viewMoreText: 'Show more',
      },
    })

    await flushPromises()

    const btn = wrapper.find('button')
    expect(btn.exists()).toBe(true)
    expect(btn.text()).toBe('Show more')
  })

  test('clicking load more invokes loadMore again', async () => {
    let call = 0
    const loadMore = vi.fn(async () => {
      call += 1
      if (call === 1) return { nMatch: 1, nLoad: 1 }
      return { nMatch: 1, nLoad: 0 }
    })

    const wrapper = mount(Pagination, {
      props: { loadMore, pageSize: 1 },
    })

    await flushPromises()
    expect(loadMore).toHaveBeenCalled()

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(loadMore.mock.calls.length).toBeGreaterThanOrEqual(2)
  })
})
