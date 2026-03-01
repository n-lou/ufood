<template>
  <div
    class="restaurant-card card bg-base-100 shadow-lg h-full w-full max-h-100 max-w-100 transition-transform transition-box-shadow duration-300 hover:scale-103 hover:shadow-xl"
  >
    <figure class="card-image-container h-full">
      <img
        :src="restaurant.pictures[0]"
        :alt="`image of ${restaurant.name}`"
        class="w-full h-full object-cover"
      />
    </figure>

    <div class="card-body p-4">
      <div>
        <h2
          class="card-title min-w-0 overflow-hidden whitespace-nowrap cursor-pointer"
          @mouseenter="startScrollLoop($event.target)"
          @mouseleave="resetScroll($event.target)"
          @wheel.passive="resetScroll($event.target)"
          @click="$router.push(`/restaurant/${restaurant.id}`)"
        >
          {{ restaurant.name }}
        </h2>
        <div
          class="flex flex-wrap gap-x-1 gap-y-0.5 no-scrollbar"
          style="max-height: 4rem; overflow: scroll"
        >
          <div
            class="badge badge-accent capitalize"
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
          <div class="w-fit">{{ '$'.repeat(restaurant.price_range) }}</div>
          <div class="divider divider-horizontal divider-black w-min m-0"></div>
          <div class="w-min">
            {{
              restaurant.opening_hours[
                ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].at(
                  new Date().getDay(),
                )
              ]
                ?.split('-', 2)
                .join('\r') || 'Closed'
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
        <p>tel.: {{ restaurant.tel }}</p>
      </div>
      <span
        class="absolute bottom-2 right-2 flex items-center justify-center font-bold p-0 h-fit w-fit origin-right"
        style="user-select: none"
        @click="openAddVisitModal"
      >
        {{ totalVisits }}
        <Utensils class="text-primary" />
      </span>
    </div>
    <ModalAddVisit :isAddVisitModalOpen="isAddVisitModalOpen" @close="closeAddVisitModal" />
  </div>
</template>

<script setup>
import { Utensils } from 'lucide-vue-next'
import { ref, onMounted } from 'vue'
import { getRestaurantVisits } from '@/services/visits.service.js'
import ModalAddVisit from '@/components/restaurant/modalAddVisit.vue'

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

const props = defineProps({
  restaurant: {
    type: Object,
    required: true,
  },
})

const totalVisits = ref(0)

const loadTotalVisits = async () => {
  const response = await getRestaurantVisits(props.restaurant.id)
  totalVisits.value = response.data.total
}

const isAddVisitModalOpen = ref(false)

const openAddVisitModal = () => {
  isAddVisitModalOpen.value = true
}

const closeAddVisitModal = () => {
  isAddVisitModalOpen.value = false
}

onMounted(() => {
  loadTotalVisits()
})
</script>
