<template>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <div class="mx-20" v-if="restaurant">
    <!-- Restaurant name title -->
    <h1 class="text-5xl font-bold text-primary my-4">{{ restaurant.name }}</h1>

    <!-- Restaurant tags -->
    <div class="flex flex-wrap gap-5 items-center my-4 mb-8">
      <!-- Rating stars -->
      <RestaurantRating :rating="restaurant.rating" />
      <!-- Genres -->
      <RestaurantGenres :genres="restaurant.genres" />
      <!-- Price level -->
      <RestaurantPriceRange :priceRange="restaurant.price_range" />
    </div>

    <div class="flex gap-5">
      <!-- Restaurant pictures -->
      <RestaurantCarousel :pictures="restaurant.pictures" />

      <div class="flex gap-5 flex-col">
        <!-- Map -->
        <div ref="mapContainer" class="map w-lg h-80"></div>

        <!-- Restaurant informations -->
        <ul>
          <strong>{{ restaurant.name }}</strong
          ><br />
          {{
            restaurant.address
          }}<br />
          <button class="text-primary underline link" @click="showRoute">Itinéraire</button>
        </ul>
        <!-- End map -->

        <div class="flex justify-between">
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
import { onMounted, ref } from 'vue'
import leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'

//const props = defineProps(['id']);
//Temporary ID for testing
const tempId = '5f31fcab55d7790550c08b10'
const restaurant = ref(null)
const loading = ref(true)

const mapContainer = ref(null)
const leafletMap = ref(null)
const routingControl = ref(null)

const loadRestaurantData = async () => {
  try {
    loading.value = true
    // const response = await getRestaurant(props.id);
    const response = await getRestaurant(tempId)
    restaurant.value = response.data
  } catch (error) {
    console.error('Failed to load restaurant:', error)
  } finally {
    loading.value = false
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
})

const showRoute = () => {
  if (!navigator.geolocation) {
    alert('Geolocation is not supported')
    return
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const userLatLng = leaflet.latLng(position.coords.latitude, position.coords.longitude)

      const restaurantLatLng = leaflet.latLng(
        restaurant.value.location.coordinates[1],
        restaurant.value.location.coordinates[0],
      )

      // Delete the old route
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
      }).addTo(leafletMap.value)
    },
    () => {
      alert('Unable to get your location')
    },
  )
}
</script>
