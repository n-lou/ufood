import { secureApi } from './api'
import { removeEmptyValues } from '../utils/removeEmptyValues'

export function getRestaurants(filters = {}) {
  return secureApi.get('/restaurants', { params: removeEmptyValues(filters) })
}

export function getRestaurant(id) {
  return secureApi.get(`/restaurants/${id}`)
}
