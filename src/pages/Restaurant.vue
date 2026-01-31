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
    <div class="card w-96 bg-secondary shadow-sm">
      <div class="card-body">
        <h1 class="card-title">Opening Hours</h1>
        <div class="flex justify-between">
          <span>Monday</span>
          <span>9:00 AM - 10:00 PM</span>
        </div>
        <div class="flex justify-between">
          <span>Tuesday</span>
          <span>9:00 AM - 10:00 PM</span>
        </div>
        <div class="flex justify-between">
          <span>Wednesday</span>
          <span>9:00 AM - 10:00 PM</span>
        </div>
        <div class="flex justify-between">
          <span>Thursday</span>
          <span>9:00 AM - 10:00 PM</span>
        </div>
        <div class="flex justify-between">
          <span>Friday</span>
          <span>9:00 AM - 11:00 PM</span>
        </div>
        <div class="flex justify-between">
          <span>Saturday</span>
          <span>10:00 AM - 11:00 PM</span>
        </div>
        <div class="flex justify-between">
          <span>Sunday</span>
          <span>10:00 AM - 9:00 PM</span>
        </div>
      </div>
    </div>

    <!-- Carte -->

    <h3>La carte</h3>

    <div ref="map" class="map"></div>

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
  </div>
</template>

<script setup>
import restaurantTest from '@/data/restaurant.json'
import RestaurantRating from '@/components/restaurant/RestaurantRating.vue'
import RestaurantGenres from '@/components/restaurant/RestaurantGenres.vue'
import RestaurantPriceRange from '@/components/restaurant/RestaurantPriceRange.vue'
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
