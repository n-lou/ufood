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
      <RestaurantCard :restaurant="restaurant" :key="restaurant.id" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import restaurantsData from '@/data/restaurants.json'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'

const restaurants = restaurantsData.items ?? []
const restaurantsList = ref(restaurants)

const price = ref('')

watch(price, (priceOptionSelected) => {
  if (!priceOptionSelected) {
    restaurantsList.value = restaurants
    return
  }
  restaurants.forEach((item) => {
    if (priceOptionSelected === item.price_range) {
      restaurantsList.value.push(item)
      console.log(item)
    }
  })
})
</script>
