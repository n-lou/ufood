<script setup>
import { Utensils } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { defineProps } from 'vue'

const router = useRouter()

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
      element.scrollLeft = scrollX
      requestAnimationFrame(animate)
    }
  }
  requestAnimationFrame(animate)
}

const resetScroll = (element) => {
  element.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth',
  })
  scrollLooping.set(element, false)
}

/* const props =  */ defineProps({
  restaurant: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <div @click="router.push(`/restaurant/${restaurant.id}`)" class="cursor-pointer">
    <div
      class="restaurant-card card bg-base-100 shadow-lg"
      @click="$router.push(`/restaurant/${restaurant.id}`)"
    >
      <figure class="card-image-container">
        <img :src="restaurant.pictures[0]" :alt="`image of ${restaurant.name}`" />
      </figure>

      <div class="card-body">
        <div>
          <h2
            class="card-title min-w-0 overflow-hidden whitespace-nowrap"
            @mouseenter="startScrollLoop($event.target)"
            @mouseleave="resetScroll($event.target)"
            @wheel.passive="resetScroll($event.target)"
          >
            {{ restaurant.name }}
          </h2>
          <div
            class="flex flex-wrap gap-x-1 gap-y-0.5 no-scrollbar"
            style="max-height: 4rem; overflow: scroll"
          >
            <div
              class="badge badge-accent"
              v-for="(genre, index) in restaurant.genres"
              :key="index"
            >
              {{ genre }}
            </div>
          </div>
        </div>
        <div>
          <div class="flex justify-around items-center text-center">
            <div class="w-min">
              {{ restaurant.rating.toString().match(/^-?\d+(?:\.\d{0,2})?/)[0] }}
              <span style="user-select: none">{{ '⭐'.repeat(restaurant.rating) }}</span>
            </div>
            <div class="divider divider-horizontal divider-black w-min m-0"></div>
            <div class="w-min">{{ '$'.repeat(restaurant.price_range) }}</div>
            <div class="divider divider-horizontal divider-black w-min m-0"></div>
            <div class="w-min">
              {{
                restaurant.opening_hours[
                  ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].at(
                    new Date().getDay(),
                  )
                ]
                  ?.split('-', 2)
                  .join('\r') || 'Fermé'
              }}
            </div>
          </div>
          <p
            class="overflow-x-auto no-scrollbar whitespace-nowrap"
            @mouseover="startScrollLoop($event.target)"
            @mouseleave="resetScroll($event.target)"
            @wheel.passive="resetScroll($event.target)"
          >
            {{ restaurant.address.split(',', 2).join(',') }}
          </p>
          <p>tél.: {{ restaurant.tel }}</p>
        </div>
        <span
          class="absolute bottom-2 right-2 flex items-center justify-center font-bold p-0 h-fit w-fit origin-right"
          style="user-select: none"
        >
          121
          <Utensils class="text-primary" />
        </span>
      </div>
    </div>
  </div>
</template>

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
