import { mount } from '@vue/test-utils'
import RestaurantRating from '@/components/restaurant/RestaurantRating.vue'
import { describe, test, expect } from 'vitest'

describe('RestaurantRating', () => {
  test('renders numeric rating with one decimal', () => {
    const wrapper = mount(RestaurantRating, {
      props: { rating: 4.25 },
    })

    expect(wrapper.text()).toContain('4.3')
  })

  test('renders zero when rating is missing', () => {
    const wrapper = mount(RestaurantRating, {
      props: { rating: 0 },
    })

    expect(wrapper.text()).toContain('0.0')
  })
})
