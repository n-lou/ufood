<script setup>
import { ref } from 'vue'
import restaurantsJSON from '../data/restaurants.json'
import user from '../data/user.json'
const restaurants = ref(restaurantsJSON.items)
</script>
<template>
  <div class="bg-base-100 text-base-content main-page">
    <div class="user-info-container">
      <div>
        <div class="avatar">
          <div class="w-16 h-16 rounded-full">
            <img src="../assets/macron.svg" alt="user's profile picture" />
          </div>
        </div>
        <p>Score: {{ user.rating }}</p>
      </div>
      <p class="user-name text-2xl">Hubert Blaine Wolfeschlegelsteinhausenbergerdorff Sr.</p>
    </div>
    <div class="divider divider-vertical divider-primary"></div>
    <div class="visited-restaurant-container flex flex-row">
      <template v-if="restaurants.length > 0">
        <div
          class="restaurant-card card bg-base-100 w-100 h-100 shadow-lg"
          v-for="{
            opening_hours,
            pictures,
            name,
            id,
            tel,
            address,
            rating,
            genres,
            price_range,
          } in restaurants"
          :key="id"
        >
          <figure class="h-5/8">
            <img :src="pictures[0]" :alt="`image of ${name}`" />
          </figure>
          <div class="card-body h-3/8" style="padding: 1rem">
            <div>
              <h2 class="card-title">{{ name }}</h2>
              <div style="display: flex">
                <div
                  class="badge badge-primary"
                  style="margin-right: 0.5rem"
                  v-for="(genre, index) in genres"
                  :key="index"
                >
                  {{ genre }}
                </div>
              </div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between">
                <p style="max-width: fit-content">
                  Rating: {{ rating.toString().match(/^-?\d+(?:\.\d{0,2})?/)[0] }}
                </p>
                <p style="max-width: fit-content">{{ price_range }}$</p>
                <p style="max-width: fit-content">
                  {{
                    opening_hours[
                      [
                        'sunday',
                        'monday',
                        'tuesday',
                        'wednesday',
                        'thursday',
                        'friday',
                        'saturday',
                      ].at(new Date().getDay())
                    ]
                  }}
                </p>
              </div>
              <p>{{ address.split(',', 2).join(',') }}</p>
              <div style="display: flex">
                <p>tel: {{ tel }}</p>
                <p style="text-align: end">Visité X fois</p>
              </div>
            </div>
          </div>
        </div>
      </template>
      <div v-else>There is nothing here!</div>
    </div>

    <!--
      This page requires the user's name, the user's score, list of recent restaurants and manage
      the absence of visited restaurants
    -->
  </div>
</template>

<style>
.user-info-container {
  display: flex;
  min-width: 250px;
  justify-content: center;
  align-items: center;
  max-width: fit-content;
}

.user-name {
  overflow-wrap: break-word;
  padding-left: 1rem;
  display: flex;
  height: fit-content;
  flex: 1;
}

.visited-restaurant-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.restaurant-card {
  margin: 1rem;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
}

.restaurant-card figure img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
