import { mount } from '@vue/test-utils'
import Navigation from '@/components/Navigation.vue'
import { test, expect } from 'vitest'

test('Renders the Navigation component', () => {
  const wrapper = mount(Navigation)
  expect(wrapper.exists()).toBe(true)
  expect(wrapper.find('[data-testid="search-bar"]').exists()).toBe(true)
  expect(wrapper.find('[data-testid="search-input"]').exists()).toBe(true)
})
