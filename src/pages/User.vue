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
        <div v-for="restaurant in visitedRestaurantsList" :key="restaurant.id">
          <RestaurantCard :restaurant="restaurant" :key="restaurant.id" />
          <div class="font-semibold w-fit text-right flex items-center">
            Personal comments: {{ restaurant.commentOfVisit }}
          </div>
          <div class="font-semibold w-fit text-right flex items-center">
            Personal rating: {{ restaurant.ratingOfVisit }}
          </div>
          <div class="font-semibold w-fit text-right flex items-center">
            Date of visit: C{{ restaurant.dateOfVisit }}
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
      class="flex text-5xl p-5 text-primary text-shadow-lg shadow-primary-content bg-base-100 items-center justify-center text-center mb-4 w-full"
      v-if="favoriteRestaurantsList.length > 0"
    >
      {{ favoriteRestaurantsList.length > 1 ? 'Favorite Restaurants' : 'Favorite Restaurant' }}
    </div>
    <div
      class="favorite-restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center"
    >
      <template v-if="favoriteRestaurantsList.length > 0">
        <div v-for="restaurant in favoriteRestaurantsList" :key="restaurant.id">
          <RestaurantCard :restaurant="restaurant" :key="restaurant.id" />
        </div>
      </template>
      <div v-else>
        <div class="text-center text-lg">
          <p class="text-center font-semibold text-lg">
            {{ user.name }} hasn't favorited any restaurants…
          </p>
          <router-link to="/" class="text-primary hover:underline text-sm"> Home </router-link>
        </div>
      </div>
    </div>
  </div>
  <div v-else>Could not load user informations...</div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getRestaurants } from '@/services/restaurants.service.js'
import { getRestaurantVisitsForUser, getUser } from '@/services/users.service.js'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'

const user = ref()
const restaurants = ref([])
const visitedRestaurants = ref([])
//const favoriteRestaurants = ref([[]])
const loadingRestaurants = ref(true)
const loadingVisitedRestaurants = ref(true)
//const loadingFavorites = ref(true)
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

// const loadFavoriteRestaurantsData = async () => {
//   try {
//     loadingFavorites.value = true
//     const response = await getFavoritesForUser("69a472ba2ef608866d780c7c")
//     favoriteRestaurants.value = response.data.items
//   } catch (error) {
//     console.error('Failed to load restaurants:', error)
//   } finally {
//     loadingFavorites.value = false
//   }
// }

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

// const visitedRestaurantsList = computed(() => {
//   const visitedRestaurantsIds = new Set(visitedRestaurants.value.map(x => x.restaurant_id));

//   console.log("visitedRestaurantsIds:");
//   console.log(visitedRestaurantsIds);

//   const filteredList = restaurants.value.filter(x =>
//     visitedRestaurantsIds.has(x.id)
//   );

//   return filteredList;
// })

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

// const favoriteRestaurantsList = computed(() => {

//   const listOfRestaurants = [[]];

//   foreach(favoriteRestaurant in favoriteRestaurants.items)
//   {
//     const favoritesMap = new Map(
//       favoriteRestaurant.value.map(visit => [visit.restaurant_id, visit])
//     )

//     listOfRestaurants.concat(
//       restaurants.value
//         .filter(restaurant => favoritesMap.has(restaurant.id))
//         .map(restaurant => {
//           const visit = favoritesMap.get(restaurant.id)

//           return {
//             ...restaurant,
//             commentOfVisit: visit.comment,
//             ratingOfVisit: visit.rating,
//             dateOfVisit: visit.date
//           }
//         })
//     )
//   }
// })

const favoriteRestaurantsList = computed(() => {
  return restaurants.value.filter((item) => {
    return item.name[0] == 'B'
  })
})

onMounted(async () => {
  loadRestaurantsData()
  loadUserData()
  loadVisitedRestaurantsData()
  //loadFavoriteRestaurantsData();
})
</script>
