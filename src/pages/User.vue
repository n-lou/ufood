<script setup>
import { ref } from 'vue'
import restaurantsJSON from '../data/restaurants.json'
import user from '../data/user.json'
// restaurantsJSON.items = []
const restaurants = ref(restaurantsJSON.items)

const autoScrollSpeed = 100 // pixels per second
const edgeDelay = 1 // seconds
let scrollLooping = new WeakMap()
const startScrollLoop = (element) => {
  scrollLooping.set(element, true)
  const max = element.scrollWidth - element.clientWidth
  if (max <= 0) return
  let direction = 1
  let waiting = 0
  let lastTime = null
  const animate = (timestamp) => {
    if (!lastTime) lastTime = timestamp
    const delta = (timestamp - lastTime) / 1000
    lastTime = timestamp
    if (waiting > 0) {
      waiting -= delta
      requestAnimationFrame(animate)
      return
    }
    let scrollX = delta * autoScrollSpeed * direction + element.scrollLeft

    if (scrollX > max || scrollX < 0) {
      scrollX = Math.min(Math.max(0, scrollX), max)
      direction *= -1
      waiting += edgeDelay
    }
    if (scrollLooping.get(element)) {
      console.log('scrolled!')
      element.scrollLeft = scrollX
      requestAnimationFrame(animate)
    } else {
      console.log('skiped!')
    }
  }
  requestAnimationFrame(animate)
}

const resetScroll = (element) => {
  console.log('reset scroll', element)
  element.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth',
  })
  scrollLooping.set(element, false)
}
</script>
<template>
  <div class="bg-base-100 text-base-content main-page">
    <div class="user-info-container">
      <div class="flex flex-row gap-2 items-center">
        <div class="avatar">
          <div class="size-16 rounded-full">
            <img src="../assets/macron.svg" alt="user's profile picture" />
          </div>
        </div>
        <p class="text-2xl" style="height: fit-content">{{ user.name }}</p>
      </div>
      <p>Score: {{ user.rating }}</p>
    </div>
    <div class="divider divider-vertical divider-primary"></div>
    <div
      class="visited-restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] justify-center"
    >
      <template v-if="restaurants.length > 0">
        <div
          class="indicator"
          style="width: 100%; height: 100%"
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
          <!-- <span class="indicator-item indicator-middle indicator-center badge badge-accent ">12 visites!</span> -->
          <div class="restaurant-card card bg-base-100 shadow-lg">
            <figure class="card-image-container">
              <img :src="pictures[0]" :alt="`image of ${name}`" />
            </figure>

            <div class="card-body">
              <div>
                <h2
                  class="card-title min-w-0 overflow-hidden whitespace-nowrap"
                  @mouseenter="startScrollLoop($event.target)"
                  @mouseleave="resetScroll($event.target)"
                  @wheel.passive="resetScroll($event.target)"
                >
                  {{ name }}
                </h2>
                <div
                  class="flex flex-wrap gap-x-1 gap-y-0.5"
                  @mouseenter="startScrollLoop($event.target)"
                  @mouseleave="resetScroll($event.target)"
                  @wheel.passive="resetScroll($event.target)"
                >
                  <div class="badge badge-primary" v-for="(genre, index) in genres" :key="index">
                    {{ genre }}
                  </div>
                </div>
              </div>
              <div>
                <div
                  class="grid grid-cols-[1fr_repeat(5,min-content)_1fr] items-center text-center"
                >
                  <div></div>
                  <div class="min-w-min">
                    {{ rating.toString().match(/^-?\d+(?:\.\d{0,2})?/)[0] }}
                    {{ '⭐'.repeat(rating) }}
                  </div>
                  <div class="divider divider-horizontal divider-black min-w-min"></div>
                  <div class="min-w-min">~{{ price_range }}$</div>
                  <div class="divider divider-horizontal divider-black min-w-min"></div>
                  <div class="min-w-min">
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
                        ?.split('-', 2)
                        .join('\r') || 'Fermer'
                    }}
                  </div>
                  <div></div>
                </div>
                <p
                  class="overflow-x-auto no-scrollbar whitespace-nowrap"
                  @mouseover="startScrollLoop($event.target)"
                  @mouseleave="resetScroll($event.target)"
                >
                  {{ address.split(',', 2).join(',') }}
                </p>
                <p>tél.: {{ tel }}</p>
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
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.visited-restaurant-container {
  width: 100%;
}

.restaurant-card {
  height: 100%;
  width: 100%;
  cursor: pointer;
}

.restaurant-card figure img {
  width: 100%;
  height: 100%;
}

.card-image-container {
  max-height: 60%;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.card-body {
  padding: 1rem;
  width: 100%;
  min-height: 40%;
  height: fit-content;
}

.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
