<script setup>
import { onMounted, ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getRestaurants } from '@/services/restaurants.service.js'
import {
  getRestaurantVisitsForUser,
  getUser,
  followUser,
  unfollowUser,
} from '@/services/users.service.js'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import FavoritesManager from '@/components/favorites/FavoritesManager.vue'
import FollowerManager from '@/components/followers/FollowerManager.vue'
import { useModalAddVisit } from '@/composables/useModalAddVisit.js'
import { userStore } from '@/stores/userStore.js'
import { DEFAULT_AVATAR } from '@/services/gravatar.service.js'

const followersModalRef = ref(null)

const {
  isAddVisitModalOpen,
  addVisitRestaurantId,
  addVisitRestaurantName,
  openAddVisitModal,
  closeAddVisitModal,
  addVisitVisit,
  ModalAddVisit,
  submit,
} = useModalAddVisit()

const handleOpenAddVisitModal = (restaurantId, restaurantName, visit) => {
  openAddVisitModal({ restaurantId, restaurantName, visit })
}

const refreshVisitTriggers = ref({})

const handleSubmit = async (formData) => {
  const result = await submit(formData)
  if (result && !result.error && addVisitRestaurantId.value) {
    refreshVisitTriggers.value = {
      ...refreshVisitTriggers.value,
      [addVisitRestaurantId.value]: Date.now(),
    }
    await loadVisitedRestaurantsData()
  }
}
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
  const visitsByRestaurant = new Map()
  for (const visit of visitedRestaurants.value) {
    const existing = visitsByRestaurant.get(visit.restaurant_id) ?? []
    existing.push(visit)
    visitsByRestaurant.set(visit.restaurant_id, existing)
  }

  return restaurants.value
    .filter((restaurant) => visitsByRestaurant.has(restaurant.id))
    .map((restaurant) => ({
      ...restaurant,
      visits: visitsByRestaurant.get(restaurant.id),
    }))
})

const formatDate = (dateString) => {
  if (!dateString) return 'Unknown date'

  return new Date(dateString).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const loadData = () => {
  loadRestaurantsData()
  loadUserData()
  loadVisitedRestaurantsData()
}

onMounted(async () => {
  loadData()

  if (userStore.userId && userStore.following.length === 0) {
    try {
      const response = await getUser(userStore.userId)
      userStore.setFollowersAndFollowing({
        followers: response.data.followers,
        following: response.data.following,
      })
    } catch (error) {
      console.error('Erreur lors de la récupération du profil connecté:', error)
    }
  }
})

watch(
  () => route.params.id,
  () => {
    loadData()
  },
)

const openFollowersModal = () => {
  followersModalRef.value?.openFollowerModal()
}

const isMyProfile = computed(() => {
  return route.params.id === userStore.userId
})

const profileAvatar = computed(() =>
  isMyProfile.value && userStore.avatarUrl ? userStore.avatarUrl : DEFAULT_AVATAR,
)

const isFollowingThisUser = computed(() => {
  return userStore.following.some((u) => u.id === route.params.id)
})

const handleFollowTopLevel = async () => {
  try {
    if (isFollowingThisUser.value) {
      await unfollowUser(route.params.id)
      userStore.removeFollowing(route.params.id)
    } else {
      await followUser(route.params.id)
      userStore.addFollowing(user.value)
    }

    await loadUserData()
  } catch (error) {
    console.error('Error on action follow:', error)
  }
}
</script>

<template>
  <div>
    <div v-if="user" class="bg-base-100 text-base-content main-page">
      <div
        class="user-info-container flex flex-row gap-2 items-center w-full rounded-full bg-linear-to-r/longer from-blue-100 to-yellow-500 p-2 justify-between"
      >
        <div class="flex items-center gap-2">
          <div class="avatar shrink-0" style="user-select: none">
            <img
              class="rounded-full size-16"
              :src="profileAvatar"
              alt="user's profile picture"
              @error="userStore.avatarUrl = null"
            />
          </div>
          <span class="text-2xl text-wrap min-w-0 w-fit break-all">{{ user.name }}</span>
        </div>
        <div class="font-semibold w-fit text-right flex items-center">{{ user.rating }}pts</div>
      </div>
      <div class="flex flex-row gap-4 items-center mt-4 mb-6">
        <div class="user-favorites">
          <FavoritesManager :user-id="route.params.id" />
        </div>

        <div class="user-followers">
          <button v-if="isMyProfile" class="btn" @click="openFollowersModal">Follower List</button>

          <template v-else>
            <button
              class="btn shadow-md transition-all mr-2"
              :class="isFollowingThisUser ? 'btn-success text-white' : 'btn-primary'"
              @click="handleFollowTopLevel"
            >
              {{ isFollowingThisUser ? 'Unfollow' : 'Follow' }}
            </button>

            <button class="btn btn-ghost btn-sm gap-4" @click="openFollowersModal">
              View his network
            </button>
          </template>
        </div>

        <FollowerManager
          v-if="user"
          ref="followersModalRef"
          :followers="user.followers"
          :following="user.following"
        />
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
              <RestaurantCard
                :restaurant="restaurant"
                :refreshVisitTrigger="refreshVisitTriggers[restaurant.id]"
                @openAddVisitModal="handleOpenAddVisitModal(restaurant.id, restaurant.name)"
              />

              <div class="bg-base-200 p-4 rounded-b-lg shadow-md space-y-4 w-full">
                <div class="font-semibold text-sm">Lastest visits :</div>
                <div
                  v-for="(visit, visitIndex) in restaurant.visits.slice().reverse().slice(0, 5)"
                  :key="visit.id ?? `visit-${visitIndex}`"
                  class="border-b border-base-300 last:border-0 cursor-pointer hover:bg-base-300"
                  @click="handleOpenAddVisitModal(restaurant.id, restaurant.name, visit)"
                >
                  <div>
                    <span>{{ visit.rating }}/5 ⭐</span> <span>{{ formatDate(visit.date) }}</span>
                  </div>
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
    <ModalAddVisit
      v-if="isAddVisitModalOpen"
      :isAddVisitModalOpen="isAddVisitModalOpen"
      :addVisitRestaurantId="addVisitRestaurantId"
      :addVisitRestaurantName="addVisitRestaurantName"
      :addVisitVisit="addVisitVisit"
      @close="closeAddVisitModal"
      @addVisit="handleSubmit"
    />
  </div>
</template>
