<template>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <div class="mx-20">
    <!-- Restaurant name title -->
    <h1 class="text-5xl font-bold text-primary my-4">{{ restaurantTest.name }}</h1>

    <!-- Restaurant tags -->
    <div class="flex flex-wrap gap-5 items-center my-4 mb-8">
      <!-- Rating stars -->
      <RestaurantRating :rating="restaurantTest.rating" />
      <!-- Genres -->
      <RestaurantGenres :genres="restaurantTest.genres" />
      <!-- Price level -->
      <RestaurantPriceRange :priceRange="restaurantTest.price_range" />
    </div>

    <div class="flex gap-5">
      <!-- Restaurant pictures -->
      <RestaurantCarousel :pictures="restaurantTest.pictures" />

      <div class="flex gap-5 flex-col">
        <!-- Carte -->
        <div ref="map" class="map w-lg h-80"></div>

        <!-- Liste des restaurants -->
        <ul>
          <li v-for="resto in restaurants" :key="resto.name">
            <strong>{{ resto.name }}</strong
            ><br />
            {{ resto.address }}<br />
            <a
              :href="`https://www.openstreetmap.org/directions?from=&to=${resto.lat},${resto.lng}`"
              target="_blank"
            >
              Itinéraire
            </a>
          </li>
        </ul>
        <!-- End carte -->

        <div class="flex justify-between">
          <!-- Restaurant contact info -->
          <RestaurantContact :address="restaurantTest.address" :tel="restaurantTest.tel" />
          <!-- Opening hours -->
          <RestaurantHours :hours="restaurantTest.opening_hours" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import restaurantTest from '@/data/restaurant.json'
import RestaurantRating from '@/components/restaurant/RestaurantRating.vue'
import RestaurantGenres from '@/components/restaurant/RestaurantGenres.vue'
import RestaurantPriceRange from '@/components/restaurant/RestaurantPriceRange.vue'
import RestaurantHours from '@/components/restaurant/RestaurantHours.vue'
import RestaurantCarousel from '@/components/restaurant/RestaurantCarousel.vue'
import RestaurantContact from '@/components/restaurant/RestaurantContact.vue'
import { onMounted, ref } from 'vue'
import leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'

const map = ref(null)

const restaurants = [
  {
    name: 'La Binerie chez Dâvid',
    lat: 46.87141725877916,
    lng: -71.44132959999173,
    address: '301-1688 Boul Pie-XI Nord',
    description: 'Offre spéciale: repas gratuit si vous remportez le concours de flatulences!',
  },
  {
    name: 'Le Sanctuaire des Maxi-Croques',
    lat: 46.78008805239253,
    lng: -71.27655913471872,
    address: '1045 Av. de la Médecine, Québec, QC G1V 0A6',
    description: 'Offre spéciale: tout maxi-croque mangé avec appétit sera gratuit!',
  },
]

onMounted(() => {
  const leafletMap = leaflet.map(map.value).setView([46.78008805239253, -71.27655913471872], 13)

  leaflet
    .tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: 'OpenStreetMap',
    })
    .addTo(leafletMap)

  restaurants.forEach((resto) => {
    const marker = leaflet.marker([resto.lat, resto.lng]).addTo(leafletMap)
    marker.bindPopup(`
      <b>${resto.name}</b><br>
      ${resto.address}<br>
      <i><small>${resto.description}</small></i>
    `)
  })
})
</script>
