<template>
  <h1 class="text-5xl font-bold my-4 text-primary text-center">uFood</h1>
  <p class="text-neutral text-lg text-center">Find the best restaurants in your area</p>
  <div class="my-4 border-b-2 border-primary w-1/2 mx-auto"></div>
  <div class="my-4 px-5 flex flex-col gap-4">
    <div class="filter-container flex flex-row gap-2 items-center justify-center">
      <label for="price-filter" class="text-primary">Filter by Price: </label>
      <select id="price-filter" class="select select-primary" v-model="price">
        <option value>None</option>
        <option :value="1">$</option>
        <option :value="2">$$</option>
        <option :value="3">$$$</option>
        <option :value="4">$$$$</option>
        <option :value="5">$$$$$</option>
      </select>

      <label for="type-filter" class="text-primary">Filter by food Type: </label>
      <select id="foodType-filter" class="select select-primary" v-model="foodType">
        <option value>None</option>
        <option value="italien">italian</option>
        <option value="asiatique">asiatique</option>
        <option value="hamburgers">hamburgers</option>
        <option value="ambiance">ambiance</option>
        <option value="fast-food">fast-food</option>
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
const foodType = ref('')

watch(price, (priceOptionSelected) => {
  if (!priceOptionSelected) {
    restaurantsList.value = restaurants
    return
  }
  restaurantsList.value = restaurants.filter((item) => item.price_range === priceOptionSelected)
})
watch(foodType, (foodTypeOptionSelected) => {
  console.log(foodTypeOptionSelected)

  if (!foodTypeOptionSelected) {
    restaurantsList.value = restaurants
    console.log('empty')
    return
  }
  restaurantsList.value = restaurants.filter((item) =>
    item.genres.some((g) => g === foodTypeOptionSelected),
  )
})
</script>
