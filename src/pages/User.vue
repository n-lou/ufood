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
      <FavoritesManager :user-id="route.params.id" />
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
  </div>
  <div v-else class="items-center justify-center flex h-96">
    <span class="loading loading-ring loading-lg text-primary"></span>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getRestaurants } from '@/services/restaurants.service.js'
import { getRestaurantVisitsForUser, getUser } from '@/services/users.service.js'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import FavoritesManager from '@/components/favorites/FavoritesManager.vue'

const user = ref()
const restaurants = ref([])
const visitedRestaurants = ref([])
const loadingRestaurants = ref(true)
const loadingVisitedRestaurants = ref(true)
const loadingUser = ref(true)
const route = useRoute()

const loadVisitedRestaurantsData = async () => {
  try {
    loadingVisitedRestaurants.value = true
    const response = await getRestaurantVisitsForUser(route.params.id)
    visitedRestaurants.value = response.data.items
  } catch (error) {
    console.error('Failed to load restaurants:', error)
  } finally {
    loadingVisitedRestaurants.value = false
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
    const response = await getUser(route.params.id)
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

const loadData = () => {
  loadRestaurantsData()
  loadUserData()
  loadVisitedRestaurantsData()
}

onMounted(async () => {
  loadData()
})

watch(
  () => route.params.id,
  () => {
    loadData()
  },
)
</script>
