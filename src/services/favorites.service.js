import { api } from './api.js'

export const FavoritesController = {
  //get all favorites
  async getFavorites(userID) {
    return api.get(`/users/${userID}/favorites`)
  },

  //create new favorites list
  async createFavorites(listName, ownerId) {
    return api.post(`/favorites`, { name: listName, owner: ownerId, restaurants: [] })
  },

  //get favorites by id
  async getFavoriteID(listId) {
    return api.get(`/favorites/${listId}`)
  },

  // update favorites list
  async updateFavorite(listId, newName) {
    return api.put(`/favorites/${listId}`, { name: newName })
  },

  // delete favorites list
  async deleteFavorite(listId) {
    return api.delete(`/favorites/${listId}`)
  },

  //add restaurant to favorites
  async addRestaurantToFavorites(listId, restaurantId) {
    return api.post(`/favorites/${listId}/restaurants`, { id: restaurantId })
  },

  //remove restaurant from favorites
  async removeRestaurantFromFavorites(listId, restaurantId) {
    return api.delete(`/favorites/${listId}/restaurants/${restaurantId}`)
  },
}
