import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import Restaurant from '@/pages/Restaurant.vue'
import { userStore } from '@/stores/userStore'
import { getRestaurant } from '@/services/restaurants.service.js'
import { getFavorites } from '@/services/users.service.js'
import { getRestaurantVisits } from '@/services/visits.service.js'
import { describe, test, expect, beforeEach, vi } from 'vitest'

vi.mock('leaflet-routing-machine', () => ({}))

vi.mock('leaflet', () => {
  const mapInstance = {
    setView: vi.fn().mockReturnThis(),
    invalidateSize: vi.fn(),
    remove: vi.fn(),
  }
  return {
    default: {
      map: vi.fn(() => mapInstance),
      tileLayer: vi.fn(() => ({ addTo: vi.fn().mockReturnThis() })),
      marker: vi.fn(() => ({
        addTo: vi.fn().mockReturnThis(),
        bindPopup: vi.fn().mockReturnThis(),
      })),
      latLng: vi.fn((a, b) => ({ lat: a, lng: b })),
    },
  }
})

vi.mock('@/services/restaurants.service.js', async (importOriginal) => {
  const mod = await importOriginal()
  return {
    ...mod,
    getRestaurant: vi.fn(),
  }
})

vi.mock('@/services/users.service.js', async (importOriginal) => {
  const mod = await importOriginal()
  return {
    ...mod,
    getFavorites: vi.fn(),
  }
})

vi.mock('@/services/visits.service.js', async (importOriginal) => {
  const mod = await importOriginal()
  return {
    ...mod,
    getRestaurantVisits: vi.fn(),
  }
})

const sampleRestaurant = {
  id: 'rest-1',
  name: 'Maple Diner',
  rating: 4.2,
  genres: ['breakfast'],
  price_range: 2,
  pictures: ['https://example.com/1.jpg'],
  location: { coordinates: [-71.2, 46.8] },
  address: '1 Main',
  tel: '555-0000',
  opening_hours: {},
}

describe('Restaurant page', () => {
  let router

  beforeEach(() => {
    global.ResizeObserver = class {
      observe() {}
      disconnect() {}
    }

    userStore.clearUser()
    userStore.setUser({ id: 'current-user', name: 'Me', email: 'me@example.com' })

    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: { template: '<div />' } },
        { path: '/restaurant/:id', name: 'Restaurant', component: Restaurant },
      ],
    })

    vi.mocked(getRestaurant).mockResolvedValue({ data: sampleRestaurant })
    vi.mocked(getRestaurantVisits).mockResolvedValue({ data: { total: 3 } })
    vi.mocked(getFavorites).mockResolvedValue({ data: { items: [] } })
  })

  test('renders restaurant name and visit count after load', async () => {
    await router.push('/restaurant/rest-1')

    const wrapper = mount(Restaurant, {
      global: {
        plugins: [router],
        stubs: {
          RestaurantRating: true,
          RestaurantGenres: true,
          RestaurantPriceRange: true,
          RestaurantHours: true,
          RestaurantCarousel: true,
          RestaurantContact: true,
          ModalAddToFavorites: true,
          ModalAddVisit: { template: '<div />' },
          Utensils: { template: '<span />' },
          Plus: { template: '<span />' },
          HeartPlus: { template: '<span />' },
        },
      },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('Maple Diner')
    expect(wrapper.text()).toContain('3')
  })
})
