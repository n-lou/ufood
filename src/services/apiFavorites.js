const API_BASE_URL = 'https://ufoodapi.herokuapp.com/unsecure'

export const FavoritesController = {
  //get all favorites
  async getFavorites(userID) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userID}/favorites`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching favorites:', error)
      return null
    }
  },

  //create new favorites list
  async createFavorites(listName, ownerId) {
    try {
      const response = await fetch(`${API_BASE_URL}/favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: listName,
          owner: ownerId,
          restaurants: [],
        }),
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error adding favorite:', error)
      return null
    }
  },

  //get favorites by id
  async getFavoriteID(listId) {
    try {
      const response = await fetch(`${API_BASE_URL}/favorites/${listId}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching favorite by ID:', error)
      return null
    }
  },

  // update favorites list
  async updateFavorite(listId, newName) {
    try {
      const response = await fetch(`${API_BASE_URL}/favorites/${listId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        // Il faut envoyer le nouveau nom de la liste !
        body: JSON.stringify({ name: newName }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error updating favorite list:', error)
      return null
    }
  },

  // delete favorites list
  async deleteFavorite(listId) {
    try {
      const response = await fetch(`${API_BASE_URL}/favorites/${listId}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error deleting favorite:', error)
      return null
    }
  },

  //add restaurant to favorites
  async addRestaurantToFavorites(id, restaurantId) {
    try {
      const response = await fetch(`${API_BASE_URL}/favorites/${id}/restaurants`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: restaurantId }),
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error adding restaurant to favorites:', error)
      return null
    }
  },

  //remove restaurant from favorites
  async removeRestaurantFromFavorites(listId, restaurantId) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/favorites/${listId}/restaurants/${restaurantId}`,
        {
          method: 'DELETE',
        },
      )
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error removing restaurant from favorites:', error)
      return null
    }
  },
}
