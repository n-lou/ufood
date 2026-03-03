<template>
  <div v-if="user" class="bg-base-100 text-base-content main-page">
    <div
      class="user-info-container flex flex-row gap-2 items-center w-full rounded-full bg-linear-to-r/longer from-blue-100 to-yellow-500 p-2 justify-between"
    >
      <div class="flex items-center gap-2">
        <div class="avatar shrink-0" style="user-select: none">
          <img
            class="rounded-full size-16"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            alt="user's profile picture"
          />
        </div>
        <span class="text-2xl text-wrap min-w-0 w-fit break-all">{{ user.name }}</span>
      </div>
      <div class="font-semibold w-fit text-right flex items-center">{{ user.rating }}pts</div>
    </div>
    <div class="user-favotires">
      <FavoritesManager />
    </div>
    <div class="divider divider-vertical divider-primary"></div>
    <div
      class="flex text-5xl p-5 text-primary text-shadow-lg shadow-primary-content bg-base-100 items-center justify-center text-center mb-4 w-full"
      v-if="visitedRestaurantsList.length > 0"
    >
      {{ visitedRestaurantsList.length > 1 ? 'Visited Restaurants' : 'Visited Restaurant' }}
    </div>
    <div
      class="visited-restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center"
    >
      <template v-if="visitedRestaurantsList.length > 0">
        <div
          v-for="restaurant in visitedRestaurantsList"
          :key="restaurant.id"
          class="w-full max-w-100"
        >
          <div class="flex flex-col w-full">
            <RestaurantCard :restaurant="restaurant" />

            <div class="bg-base-200 p-4 rounded-b-lg shadow-md space-y-2 w-full">
              <div class="text-sm">
                <span class="font-semibold">Personal comment:</span>
                <p class="text-base-content/80 whitespace-pre-line break-words">
                  {{ restaurant.commentOfVisit || 'No comment' }}
                </p>
              </div>

              <div class="text-sm">
                <span class="font-semibold">Personal rating:</span>
                ⭐ {{ restaurant.ratingOfVisit }}/5
              </div>

              <div class="flex items-center justify-between text-sm">
                <span class="text-base-content/60">Visited on</span>

                <span class="font-medium text-primary">
                  {{ formatDate(restaurant.dateOfVisit) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </template>
      <div v-else>
        <div class="text-center text-lg">
          <p class="text-center font-semibold text-lg">
            {{ user.name }} hasn't visited any restaurants…
          </p>
          <router-link to="/" class="text-primary hover:underline text-sm"> Home </router-link>
        </div>
      </div>
    </div>

    <div
      v-if="favoriteRestaurantsList.length > 0"
      class="flex text-5xl p-5 text-primary text-center justify-center"
    >
      Favorite Lists
    </div>

    <div v-if="favoriteRestaurantsList.length > 0">
      <div v-for="favorite in favoriteRestaurantsList" :key="favorite.id" class="mb-10">
        <!-- Titre de la liste -->
        <h2 class="text-3xl font-bold mb-4 text-center">
          {{ favorite.name }}
        </h2>

        <!-- Restaurants de cette liste -->
        <div
          class="grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center"
        >
          <div v-for="restaurant in favorite.restaurants" :key="restaurant.id">
            <RestaurantCard :restaurant="restaurant" />
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center">{{ user.name }} hasn't created any favorite lists…</div>
  </div>
  <div v-else>Could not load user informations...</div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getRestaurants } from '@/services/restaurants.service.js'
import {
  getRestaurantVisitsForUser,
  getUser,
  getFavoritesForUser,
} from '@/services/users.service.js'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import FavoritesManager from '@/components/favorites/FavoritesManager.vue'

const user = ref()
const restaurants = ref([])
const visitedRestaurants = ref([])
const favoriteRestaurants = ref([[]])
const loadingRestaurants = ref(true)
const loadingVisitedRestaurants = ref(true)
const loadingFavorites = ref(true)
const loadingUser = ref(true)

const loadVisitedRestaurantsData = async () => {
  try {
    loadingVisitedRestaurants.value = true
    const response = await getRestaurantVisitsForUser('69a472ba2ef608866d780c7c')
    visitedRestaurants.value = response.data.items
  } catch (error) {
    console.error('Failed to load restaurants:', error)
  } finally {
    loadingVisitedRestaurants.value = false
  }
}

const loadFavoriteRestaurantsData = async () => {
  try {
    loadingFavorites.value = true
    const response = await getFavoritesForUser('69a472ba2ef608866d780c7c')
    favoriteRestaurants.value = response.data.items
  } catch (error) {
    console.error('Failed to load restaurants:', error)
  } finally {
    loadingFavorites.value = false
  }
}

const loadRestaurantsData = async () => {
  try {
    loadingRestaurants.value = true
    const response = await getRestaurants({ limit: 200 })
    restaurants.value = response.data.items
  } catch (error) {
    console.error('Failed to load restaurants:', error)
  } finally {
    loadingRestaurants.value = false
  }
}

const loadUserData = async () => {
  try {
    loadingUser.value = true
    const response = await getUser('69a472ba2ef608866d780c7c')
    user.value = response.data
  } catch (error) {
    console.error('Failed to load user:', error)
  } finally {
    loadingUser.value = false
  }
}

const visitedRestaurantsList = computed(() => {
  const visitsMap = new Map(visitedRestaurants.value.map((visit) => [visit.restaurant_id, visit]))

  return restaurants.value
    .filter((restaurant) => visitsMap.has(restaurant.id))
    .map((restaurant) => {
      const visit = visitsMap.get(restaurant.id)

      return {
        ...restaurant,
        commentOfVisit: visit.comment,
        ratingOfVisit: visit.rating,
        dateOfVisit: visit.date,
      }
    })
})

const favoriteRestaurantsList = computed(() => {
  if (!favoriteRestaurants.value?.length || !restaurants.value?.length) {
    return []
  }

  return favoriteRestaurants.value.map((favoriteList) => {
    const ids = new Set(favoriteList.restaurants.map((r) => r.id))

    // On récupère les vrais objets restaurants
    const fullRestaurants = restaurants.value.filter((restaurant) => ids.has(restaurant.id))

    return {
      id: favoriteList.id,
      name: favoriteList.name,
      restaurants: fullRestaurants,
    }
  })
})

const formatDate = (dateString) => {
  if (!dateString) return 'Unknown date'

  return new Date(dateString).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  })
}

onMounted(async () => {
  loadRestaurantsData()
  loadUserData()
  loadVisitedRestaurantsData()
  loadFavoriteRestaurantsData()
})
</script>
