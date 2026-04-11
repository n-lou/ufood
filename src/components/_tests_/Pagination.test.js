import { mount } from '@vue/test-utils'
import Pagination from '@/components/Pagination.vue'
import { test, expect } from 'vitest'

test('Renders the Pagination component', () => {
  const wrapper = mount(Pagination, {
    props: {
      loadMore: () => {
        return {
          nMatch: 10,
          nLoad: 10,
        }
      },
    },
  })
  expect(wrapper.exists()).toBe(true)
  expect(wrapper.find('[data-testid="pagination"]').exists()).toBe(true)
})
