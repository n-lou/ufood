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
        <!-- Carte -->
        <div ref="map" class="map w-lg h-80"></div>

        <!-- Liste des restaurants -->
        <ul>
          <strong>{{ restaurant.name }}</strong
          ><br />
          {{
            restaurant.address
          }}<br />
          <a
            :href="`https://www.openstreetmap.org/directions?from=&to=${restaurant.location.coordinates[1]},${restaurant.location.coordinates[0]}`"
            target="_blank"
          >
            Itinéraire
          </a>
        </ul>
        <!-- End carte -->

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

//const props = defineProps(['id']);
//Temporary ID for testing
const tempId = '5f31fcab55d7790550c08b10'
const restaurant = ref(null)
const loading = ref(true)
const map = ref(null)

const loadRestaurantData = async () => {
  try {
    loading.value = true
    // const response = await getRestaurant(props.id);
    const response = await getRestaurant(tempId)
    console.log(response)
    restaurant.value = response.data
  } catch (error) {
    console.error('Failed to load restaurant:', error)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await loadRestaurantData()

  const coordinates = [
    restaurant.value.location.coordinates[1],
    restaurant.value.location.coordinates[0],
  ]

  const leafletMap = leaflet.map(map.value).setView(coordinates, 13)

  leaflet
    .tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: 'OpenStreetMap',
    })
    .addTo(leafletMap)

  console.log(restaurant.value.location.coordinates[0])

  const marker = leaflet.marker(coordinates).addTo(leafletMap)
  marker.bindPopup(`
      <b>${restaurant.value.name}</b><br>
      ${restaurant.value.address}<br>
    `)
})
</script>
