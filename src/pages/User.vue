<script setup>
import { ref } from 'vue'
import restaurantsJSON from '../data/restaurants.json'
import user from '../data/user.json'
import { RouterLink } from 'vue-router'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'

// restaurantsJSON.items = restaurantsJSON.items.slice(0, 3) // aucun restaurant
const restaurants = ref(restaurantsJSON.items)
</script>
<template>
  <div class="bg-base-100 text-base-content main-page">
    <div
      class="user-info-container flex flex-row gap-2 items-center w-full rounded-full bg-linear-to-r/longer from-blue-100 to-yellow-500 p-2 justify-between"
    >
      <div class="flex items-center gap-2">
        <div class="avatar shrink-0" style="user-select: none">
          <img
            class="rounded-full size-16"
            src="../assets/macron.svg"
            alt="user's profile picture"
          />
        </div>
        <span class="text-2xl text-wrap min-w-0 w-fit">{{ user.name }}</span>
      </div>
      <div class="font-semibold w-fit text-right flex items-center">{{ user.rating }}pts</div>
    </div>
    <div class="divider divider-vertical divider-primary"></div>
    <div
      class="flex text-5xl p-5 text-primary text-shadow-lg shadow-primary-content bg-base-100 items-center justify-center text-center mb-4 w-fit"
      v-if="restaurants.length > 0"
    >
      {{ restaurants.length > 1 ? 'Restaurants visités' : 'Restaurant visité' }}
    </div>
    <div
      class="visited-restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center"
    >
      <template v-if="restaurants.length > 0">
        <div v-for="restaurant in restaurants" :key="restaurant.id">
          <RestaurantCard :restaurant="restaurant" :key="restaurant.id" />
        </div>
      </template>
      <div v-else>
        <div class="text-center text-lg">
          <p class="text-center font-semibold text-lg">Il n’y a rien ici…</p>
          <router-link to="/" class="text-primary hover:underline text-sm">
            Retour à l’accueil
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
