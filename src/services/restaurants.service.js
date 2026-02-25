import { unsecureApi } from './api'
import { removeEmptyValues } from '../utils/removeEmptyValues'

export function getRestaurants(filters = {}) {
  return unsecureApi.get('/restaurants', { params: removeEmptyValues(filters) })
}

export function getRestaurant(id) {
  return unsecureApi.get(`/restaurants/${id}`)
}
