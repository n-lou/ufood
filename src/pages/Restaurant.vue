<template>
  <div class="mx-5md:mx-20" v-if="restaurant">
    <!-- Restaurant name title -->
    <h1 class="text-5xl font-bold my-4">{{ restaurant.name }}</h1>

    <!-- Restaurant tags -->
    <div class="flex flex-wrap gap-5 items-center my-4 mb-8">
      <!-- Rating stars -->
      <RestaurantRating :rating="restaurant.rating" />
      <!-- Genres -->
      <RestaurantGenres :genres="restaurant.genres" />
      <!-- Price level -->
      <RestaurantPriceRange :priceRange="restaurant.price_range" />
    </div>

    <div class="flex gap-5 flex-col md:flex-row">
      <!-- Restaurant pictures -->
      <RestaurantCarousel :pictures="restaurant.pictures" class="w-full md:size-1/2" />

      <div class="flex gap-5 flex-col w-full md:size-1/2">
        <div class="relative size-full">
          <!-- Calculating route overlay  -->
          <div
            v-if="loadingRoute"
            class="absolute inset-0 flex flex-col items-center justify-center bg-white/70 z-1000 pointer-events-none"
          >
            <span class="loading loading-spinner loading-lg text-primary"></span>
            <p class="mt-2 text-sm text-gray-700">Calculating route...</p>
          </div>

          <!-- Leaflet map container (ratio 16:9 conservé au redimensionnement) -->
          <div ref="mapContainer" class="w-full aspect-[4/3] min-h-0"></div>
        </div>

        <!-- Restaurant informations -->
        <ul>
          <strong>{{ restaurant.name }}</strong
          ><br />
          {{
            restaurant.address
          }}<br />
          <button class="text-primary underline link" @click="showRoute" :disabled="loadingRoute">
            {{ loadingRoute ? 'Calculating route...' : 'Get directions' }}
          </button>
        </ul>
        <!-- End map -->

        <div class="flex justify-start gap-5 flex-wrap">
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
  </div>
  <div class="flex h-64 w-full items-center justify-center" v-else>
    <span class="loading loading-ring loading-lg text-primary"></span>
  </div>
</template>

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
import leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'

const restaurant = ref(null)
const route = useRoute()
const loadingRestaurants = ref(true)

const mapContainer = ref(null)
const leafletMap = ref(null)
const routingControl = ref(null)
const loadingRoute = ref(false)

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

onMounted(async () => {
  await loadRestaurantData()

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
  const resizeObserver = new ResizeObserver(() => {
    leafletMap.value?.invalidateSize()
  })
  resizeObserver.observe(mapContainer.value)
  onUnmounted(() => resizeObserver.disconnect())
})

watch(
  () => route.params.id,
  () => {
    loadRestaurantData()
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
</script>
