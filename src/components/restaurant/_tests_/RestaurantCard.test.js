import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import { getRestaurantVisits } from '@/services/visits.service.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('@/services/visits.service.js', () => ({
  getRestaurantVisits: vi.fn(),
}))

const baseRestaurant = {
  id: 'r-99',
  name: 'Test Bistro',
  pictures: ['https://example.com/img.jpg'],
  genres: ['Cafe'],
  rating: 4,
  price_range: 2,
  opening_hours: {
    sunday: '10:00-22:00',
    monday: '10:00-22:00',
    tuesday: '10:00-22:00',
    wednesday: '10:00-22:00',
    thursday: '10:00-22:00',
    friday: '10:00-22:00',
    saturday: '10:00-22:00',
  },
  address: '123 Main St, City',
  tel: '555-0100',
}

class MockIntersectionObserver {
  constructor(callback) {
    this._callback = callback
  }

  observe(element) {
    this._callback([{ isIntersecting: true, target: element }])
  }

  disconnect() {}
}

describe('RestaurantCard', () => {
  let router

  beforeEach(() => {
    vi.mocked(getRestaurantVisits).mockResolvedValue({ data: { total: 7 } })
    global.IntersectionObserver = MockIntersectionObserver
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: { template: '<div />' } },
        { path: '/restaurant/:id', component: { template: '<div />' } },
      ],
    })
  })

  function mountCard(props = {}) {
    return mount(RestaurantCard, {
      props: {
        restaurant: baseRestaurant,
        ...props,
      },
      global: {
        plugins: [router],
        stubs: {
          Utensils: { template: '<span data-testid="utensils-icon" />' },
          Plus: { template: '<span data-testid="plus-icon" />' },
        },
      },
    })
  }

  test('renders restaurant name and loads visit count after intersection', async () => {
    const wrapper = mountCard()

    await flushPromises()

    expect(wrapper.text()).toContain('Test Bistro')
    expect(getRestaurantVisits).toHaveBeenCalledWith('r-99')
    expect(wrapper.text()).toContain('7')
  })

  test('navigates to restaurant page when the card is clicked', async () => {
    const pushSpy = vi.spyOn(router, 'push')
    const wrapper = mountCard()
    await flushPromises()

    await wrapper.find('.restaurant-card').trigger('click')

    expect(pushSpy).toHaveBeenCalledWith('/restaurant/r-99')
    pushSpy.mockRestore()
  })

  test('emits openAddVisitModal with ids when the add button is clicked', async () => {
    const wrapper = mountCard()
    await flushPromises()

    await wrapper.find('[data-tip="Add a visit"]').trigger('click')

    expect(wrapper.emitted('openAddVisitModal')).toHaveLength(1)
    expect(wrapper.emitted('openAddVisitModal')[0][0]).toEqual({
      restaurantId: 'r-99',
      restaurantName: 'Test Bistro',
    })
  })

  test('hides add-visit control when hideAddVisitButton is true', async () => {
    const wrapper = mountCard({ hideAddVisitButton: true })
    await flushPromises()

    expect(wrapper.find('[data-testid="plus-icon"]').exists()).toBe(false)
  })
})
