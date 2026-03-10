<script setup>
import RestaurantRating from '@/components/restaurant/RestaurantRating.vue'
import RestaurantGenres from '@/components/restaurant/RestaurantGenres.vue'
import RestaurantPriceRange from '@/components/restaurant/RestaurantPriceRange.vue'
import RestaurantHours from '@/components/restaurant/RestaurantHours.vue'
import RestaurantCarousel from '@/components/restaurant/RestaurantCarousel.vue'
import RestaurantContact from '@/components/restaurant/RestaurantContact.vue'

import { getRestaurant } from '@/services/restaurants.service.js'
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getFavorites } from '@/services/users.service.js'
import leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'

import { Utensils, Plus, HeartPlus } from 'lucide-vue-next'
import { getRestaurantVisits } from '@/services/visits.service.js'
import { useModalAddVisit } from '@/composables/useModalAddVisit.js'

import {
  addRestaurantToFavorites,
  removeRestaurantFromFavorites,
} from '@/services/favorites.service.js'
import ModalAddToFavorites from '@/components/restaurant/modalAddToFavorites.vue'
import { userStore } from '@/stores/userStore'

const restaurant = ref(null)
const route = useRoute()
const loadingRestaurants = ref(true)

const mapContainer = ref(null)
const leafletMap = ref(null)
const routingControl = ref(null)
const loadingRoute = ref(false)

const visitCount = ref(0)

const favorites = ref([])
const favoriteModalRef = ref(null)

const {
  isAddVisitModalOpen,
  addVisitRestaurantId,
  addVisitRestaurantName,
  openAddVisitModal,
  closeAddVisitModal,
  ModalAddVisit,
  submit,
} = useModalAddVisit()

const loadRestaurantData = async () => {
  try {
    loadingRestaurants.value = true
    const response = await getRestaurant(route.params.id)
    restaurant.value = response.data
  } catch (error) {
    console.error('Failed to load restaurant:', error)
  } finally {
    loadingRestaurants.value = false
  }
}

const loadRestaurantVisitData = async () => {
  try {
    const response = await getRestaurantVisits(route.params.id)
    visitCount.value = response.data.total
  } catch (error) {
    console.error('Failed to load restaurant visit:', error)
    visitCount.value = 0
  }
}

const loadUserFavoritesData = async () => {
  try {
    const response = await getFavorites(userStore.userId)
    favorites.value = response.data.items.map(({ id, name, restaurants }) => ({
      id,
      name,
      inFavorite: restaurants.some((rest) => restaurant.value.id === rest.id),
    }))
  } catch (error) {
    console.error('Failed to load lists from the user:', error)
  }
}

let resizeObserver = null

onMounted(async () => {
  await loadRestaurantData()
  await loadRestaurantVisitData()
  await loadUserFavoritesData()

  const restaurantCoordinates = [
    restaurant.value.location.coordinates[1],
    restaurant.value.location.coordinates[0],
  ]

  leafletMap.value = leaflet.map(mapContainer.value).setView(restaurantCoordinates, 13)

  leaflet
    .tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: 'OpenStreetMap',
    })
    .addTo(leafletMap.value)

  leaflet.marker(restaurantCoordinates).addTo(leafletMap.value).bindPopup(`
      <b>${restaurant.value.name}</b><br>
      ${restaurant.value.address}
    `)

  // Redessiner la carte quand le conteneur change de taille (ratio dynamique)
  resizeObserver = new ResizeObserver(() => {
    leafletMap.value?.invalidateSize()
  })
  resizeObserver.observe(mapContainer.value)
})

onUnmounted(() => resizeObserver?.disconnect())

watch(
  () => route.params.id,
  async () => {
    await loadRestaurantData()
    await loadRestaurantVisitData()
    await loadUserFavoritesData()
  },
)

const showRoute = () => {
  if (!navigator.geolocation) {
    alert('Geolocation is not supported')
    return
  }

  loadingRoute.value = true

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const userLatLng = leaflet.latLng(position.coords.latitude, position.coords.longitude)

      const restaurantLatLng = leaflet.latLng(
        restaurant.value.location.coordinates[1],
        restaurant.value.location.coordinates[0],
      )

      // Remove old route
      if (routingControl.value) {
        leafletMap.value.removeControl(routingControl.value)
      }

      routingControl.value = leaflet.Routing.control({
        waypoints: [userLatLng, restaurantLatLng],
        addWaypoints: false,
        draggableWaypoints: false,
        routeWhileDragging: false,
        show: false,
        lineOptions: {
          styles: [{ color: '#2563eb', weight: 5 }],
        },
      })
        .on('routingstart', () => {})
        .on('routesfound', (e) => {
          loadingRoute.value = false

          const route = e.routes[0]

          const bounds = leaflet.latLngBounds(
            route.coordinates.map((coord) => [coord.lat, coord.lng]),
          )

          leafletMap.value.fitBounds(bounds, {
            padding: [30, 30], // margins
            animate: true,
          })
        })
        .on('routingerror', () => {
          loadingRoute.value = false
          alert("Impossible de calculer l'itinéraire")
        })
        .addTo(leafletMap.value)
    },
    () => {
      loadingRoute.value = false
      alert('Unable to get your location')
    },
  )
}

const handleSubmit = async (formData) => {
  const result = await submit(formData)
  if (result && !result.error && addVisitRestaurantId.value) {
    visitCount.value += +1
  }
}

const openFavoriteModal = () => {
  favoriteModalRef.value?.openFavoriteModal()
}

const handleAddFavorite = async (id) => {
  const favorite = favorites.value.find((favorite) => favorite.id === id)
  if (!favorite) return
  favorite.inFavorite = true
  try {
    await addRestaurantToFavorites(id, restaurant.value.id)
  } catch (error) {
    favorite.inFavorite = false
    console.error('Failed to add restaurant to fravorite:', error)
  }
}

const handleRemoveFavorite = async (id) => {
  const favorite = favorites.value.find((favorite) => favorite.id === id)
  if (!favorite) {
    console.log('nothing found')
    return
  }
  favorite.inFavorite = false
  try {
    await removeRestaurantFromFavorites(id, restaurant.value.id)
  } catch (error) {
    favorite.inFavorite = true
    console.error('Failed to remove restaurant from fravorite:', error)
  }
}

const handleFavoritesUpdated = async () => {
  await loadUserFavoritesData()
}
</script>

<template>
  <div class="mx-5md:mx-20 p-2" v-if="restaurant">
    <!-- Restaurant name title -->
    <h1 class="text-5xl font-bold my-4 text-center md:text-left">{{ restaurant.name }}</h1>

    <div class="flex flex-wrap flex-col my-4 mb-8 gap-2 items-center md:items-start">
      <!-- Restaurant tags -->
      <div class="flex flex-wrap gap-5 items-center">
        <!-- Rating stars -->
        <RestaurantRating :rating="restaurant.rating" />
        <!-- Genres -->
        <RestaurantGenres :genres="restaurant.genres" />
        <!-- Price level -->
        <RestaurantPriceRange :priceRange="restaurant.price_range" />
      </div>

      <!-- Restaurant lists -->
      <div
        class="flex flex-row flex-wrap gap-2 items-center w-fit max-w-full justify-center md:justify-start"
      >
        <button
          class="btn btn-outline btn-primary h-8 px-2 rounded-full tooltip md:tooltip-right tooltip-bottom"
          @click="
            openAddVisitModal({ restaurantId: restaurant.id, restaurantName: restaurant.name })
          "
          data-tip="Add a visit"
        >
          <span class="flex items-center gap-1">
            {{ visitCount }}
            <span class="flex items-center">
              <Utensils class="w-5 h-5" />
              <Plus class="w-4 h-4" />
            </span>
          </span>
        </button>

        <div
          v-for="favorite in favorites.filter((fav) => fav.inFavorite)"
          :key="favorite.id"
          class="flex justify-start items-center outline rounded-full px-2 h-8 whitespace-nowrap max-w-full min-w-0 truncate"
        >
          {{ favorite.name }}
        </div>

        <button
          class="btn btn-outline rounded-full h-8 px-2 tooltip md:tooltip-right tooltip-bottom flex items-center"
          @click="openFavoriteModal()"
          data-tip="Add to favorite list"
        >
          <HeartPlus class="w-5 h-5" />
        </button>
        <ModalAddToFavorites
          ref="favoriteModalRef"
          :favorites="favorites"
          @addToFavorite="handleAddFavorite"
          @removeFromFavorite="handleRemoveFavorite"
          @favoritesUpdated="handleFavoritesUpdated"
        />
      </div>
    </div>

    <div class="flex gap-5 flex-col items-center">
      <!-- Restaurant pictures -->
      <RestaurantCarousel :pictures="restaurant.pictures" class="w-full lg:size-1/2" />

      <div class="flex gap-5 flex-col w-full md:flex-row justify-center">
        <!-- Leaflet map container (ratio 16:9 conservé au redimensionnement) -->
        <div ref="mapContainer" class="w-full aspect-video min-h-0 max-w-250 rounded-lg">
          <!-- Calculating route overlay  -->
          <div
            v-if="loadingRoute"
            class="absolute inset-0 flex flex-col items-center justify-center bg-white/70 z-1000 pointer-events-none"
          >
            <span class="loading loading-spinner loading-lg text-primary"></span>
            <p class="mt-2 text-sm text-gray-700">Calculating route...</p>
          </div>
        </div>
        <!-- End map -->

        <div class="flex flex-col justify-start gap-5 flex-wrap">
          <div class="flex flex-col gap-1">
            <!-- Button to get directions -->
            <button class="btn btn-primary" @click="showRoute" :disabled="loadingRoute">
              {{ loadingRoute ? 'Calculating route...' : 'Get directions' }}
            </button>
            <div class="items-center flex flex-col">
              <div>Have you visited this restaurant?</div>
              <button
                class="btn btn-primary w-full"
                @click="
                  openAddVisitModal({
                    restaurantId: restaurant.id,
                    restaurantName: restaurant.name,
                  })
                "
              >
                Leave a review!
              </button>
            </div>
          </div>
          <!-- Restaurant contact info -->
          <RestaurantContact
            :address="restaurant.address"
            :tel="restaurant.tel"
            :coordinates="restaurant.location.coordinates"
          />
          <!-- Opening hours -->
          <RestaurantHours :hours="restaurant.opening_hours" />
        </div>
      </div>
    </div>
    <ModalAddVisit
      v-if="isAddVisitModalOpen"
      :isAddVisitModalOpen="isAddVisitModalOpen"
      :addVisitRestaurantId="addVisitRestaurantId"
      :addVisitRestaurantName="addVisitRestaurantName"
      @close="closeAddVisitModal"
      @addVisit="handleSubmit"
    />
  </div>
  <div class="flex h-64 w-full items-center justify-center" v-else>
    <span class="loading loading-ring loading-lg text-primary"></span>
  </div>
</template>
