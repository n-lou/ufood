import { mount } from '@vue/test-utils'
import RestaurantGenres from '@/components/restaurant/RestaurantGenres.vue'
import { describe, test, expect } from 'vitest'

describe('RestaurantGenres', () => {
  test('renders a badge per genre', () => {
    const wrapper = mount(RestaurantGenres, {
      props: { genres: ['Italian', 'Pizza'] },
    })

    const badges = wrapper.findAll('.badge')
    expect(badges).toHaveLength(2)
    expect(badges[0].text()).toBe('Italian')
    expect(badges[1].text()).toBe('Pizza')
  })
})
