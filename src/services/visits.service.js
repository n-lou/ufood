import api from './api'
import { removeEmptyValues } from '../utils/removeEmptyValues'

export function getRestaurantVisits(restaurantId) {
  return api.get(`/restaurants/${restaurantId}/visits`)
}

export function addUserVisitForRestaurant(userId, restaurantId, visit) {
  return api.post(`/users/${userId}/restaurants/visits`, {
    restaurant_id: restaurantId,
    ...removeEmptyValues(visit),
  })
}
