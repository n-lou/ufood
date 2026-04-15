import { mount } from '@vue/test-utils'
import RestaurantPriceRange from '@/components/restaurant/RestaurantPriceRange.vue'
import { describe, test, expect } from 'vitest'

describe('RestaurantPriceRange', () => {
  test('renders dollar signs matching priceRange', () => {
    const wrapper = mount(RestaurantPriceRange, {
      props: { priceRange: 3 },
    })

    expect(wrapper.text()).toBe('$$$')
  })
})
