import { mount } from '@vue/test-utils'
import SearchBar from '@/components/SearchBar.vue'
import { test, expect } from 'vitest'

test('Renders the SearchBar component', () => {
  const wrapper = mount(SearchBar, {
    props: {
      searchRestaurants: true,
      searchUsers: true,
    },
  })
  expect(wrapper.exists()).toBe(true)
  expect(wrapper.find('[data-testid="search-bar"]').exists()).toBe(true)
  expect(wrapper.find('[data-testid="search-input"]').exists()).toBe(true)
})
