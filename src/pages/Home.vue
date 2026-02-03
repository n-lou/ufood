<template>
  <div class="mb-4 flex flex-col gap-4">
    <div class="filter-container flex flex-row gap-2 items-center justify-center">
      <label for="price-filter" class="text-primary">Filter by Price: </label>
      <select id="price-filter" class="select select-primary" v-model="price">
        <option value="">None</option>
        <option :value="1">$</option>
        <option :value="2">$$</option>
        <option :value="3">$$$</option>
        <option :value="4">$$$$</option>
        <option :value="5">$$$$$</option>
      </select>
    </div>
    <div
      class="restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center w-full"
    >
      <div v-for="restaurant in restaurantsList" :key="restaurant.id">
        <RestaurantCard :restaurant="restaurant" :key="restaurant.id" />
      </div>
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
