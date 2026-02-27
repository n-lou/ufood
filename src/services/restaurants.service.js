import { api } from './api'
import { removeEmptyValues } from '../utils/removeEmptyValues'

export function getRestaurants(filters = {}) {
  return api.get('/restaurants', { params: removeEmptyValues(filters) })
}

export function getRestaurant(id) {
  return api.get(`/restaurants/${id}`)
}
