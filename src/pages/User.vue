<script setup>
import { ref } from 'vue'
import restaurantsJSON from '../data/restaurants.json'
import user from '../data/user.json'
// restaurantsJSON.items = [] // aucun restaurant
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
      class="visited-restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] justify-center"
    >
      <template v-if="restaurants.length > 0">
        <div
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
          <div
            class="restaurant-card card bg-base-100 shadow-lg"
            @click="$router.push('/restaurants/' + id)"
          >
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
                <div class="flex justify-around items-center text-center">
                  <div class="w-min">
                    {{ rating.toString().match(/^-?\d+(?:\.\d{0,2})?/)[0] }}
                    <span style="user-select: none">{{ '⭐'.repeat(rating) }}</span>
                  </div>
                  <div class="divider divider-horizontal divider-black w-min m-0"></div>
                  <div class="w-min">~{{ price_range }}$</div>
                  <div class="divider divider-horizontal divider-black w-min m-0"></div>
                  <div class="w-min">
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
              <span
                class="absolute bottom-0 right-0 flex items-center justify-center font-bold p-0 h-fit w-fit origin-right"
                style="user-select: none"
              >
                121
                <img src="../assets/visits.svg" alt="Le nombre de visites" class="w-8 h-8" />
              </span>
            </div>
          </div>
        </div>
      </template>
      <div v-else>
        <div class="text-center text-lg">
          <p class="text-center font-semibold text-lg">Il n’y a rien ici…</p>
          <a href="/" class="text-primary hover:underline text-sm"> Retour à l’accueil </a>
        </div>
      </div>
    </div>
    <!--
      This page requires the user's name, the user's score, list of recent restaurants and manage
      the absence of visited restaurants
    -->
  </div>
</template>

<style>
.visited-restaurant-container {
  width: 100%;
}

.restaurant-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 25rem;
  max-width: 100%;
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
  flex: 1 1 auto;
  min-height: 0;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.card-body {
  padding: 1rem;
  width: 100%;
  flex: 0 0 auto;
}

.main-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
