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
    <div class="user-info-container flex flex-row gap-2 items-center w-full p-2 justify-between">
      <div
        class="visited-restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center"
        v-for="restaurant in restaurantsList"
        :key="restaurant.id"
      >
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

<style>
.visited-restaurant-container {
  width: 100%;
}

.restaurant-card {
  height: 100%;
  max-height: 25rem;
  max-width: 25rem;
  cursor: pointer;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}
.restaurant-card:hover {
  transform: scale(1.03);
  box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.4);
}
@keyframes restaurant-hover {
  from {
    transform: scale(1);
  }

  to {
    transform: scale(4);
  }
}

.restaurant-card figure img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-image-container {
  height: 100%;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.card-body {
  padding: 1rem;
}

.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
