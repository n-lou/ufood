<template>
  <div>
    <div>
      <label for="price-filter">Filter by Price: </label>
      <select id="price-filter" v-model="price">
        <option value="">None</option>
        <option :value="1">$</option>
        <option :value="2">$$</option>
        <option :value="3">$$$</option>
        <option :value="4">$$$$</option>
        <option :value="5">$$$$$</option>
      </select>
    </div>
    <div class="restaurant" v-for="restaurant in restaurantsList" :key="restaurant.id">
      <div class="restaurant-name" @click="openRestaurant(restaurant.id)">
        {{ restaurant.name }}
      </div>
      <img
        v-if="restaurant.pictures?.[0]"
        :src="restaurant.pictures[0]"
        :alt="restaurant.name + ' - picture not available'"
        width="200"
      />
      <div>Price range: {{ '$'.repeat(restaurant.price_range) ?? 'Price not available' }}</div>
      <div class="btn btn-primary" @click="router.push(`/restaurant/${restaurant.id}`)">
        Open Restaurant
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import restaurantsData from '@/data/restaurants.json'
import { useRouter } from 'vue-router'

const router = useRouter()
const restaurants = restaurantsData.items ?? []
let restaurantsList = restaurants

const price = ref('')

watch(price, (priceOptionSelected) => {
  if (!priceOptionSelected) {
    restaurantsList.value = restaurants
    return
  }
  restaurantsList = []
  restaurants.forEach((item) => {
    if (priceOptionSelected === item.price_range) {
      restaurantsList.push(item)
      console.log(item)
    }
  })
})
</script>
