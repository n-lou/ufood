import api from './api'

export function getFavorites(userId) {
  return api.get(`/users/${userId}/favorites`)
}

export function createFavorites(listName, ownerId) {
  return api.post(`/favorites`, { name: listName, owner: ownerId, restaurants: [] })
}

export function getFavoriteById(listId) {
  return api.get(`/favorites/${listId}`)
}

export function updateFavorite(listId, newName) {
  return api.put(`/favorites/${listId}`, { name: newName })
}

export function deleteFavorite(listId) {
  return api.delete(`/favorites/${listId}`)
}

export function addRestaurantToFavorites(listId, restaurantId) {
  return api.post(`/favorites/${listId}/restaurants`, { id: restaurantId })
}

export function removeRestaurantFromFavorites(listId, restaurantId) {
  return api.delete(`/favorites/${listId}/restaurants/${restaurantId}`)
}
