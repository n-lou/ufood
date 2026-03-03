<script setup>
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'

const props = defineProps({
  group: { type: Object, default: null },
})
</script>

<template>
  <div class="flex items-center justify-between mb-6">
    <h2 class="text-2xl font-bold text-primary">{{ props.group?.title ?? 'Favorites' }}</h2>
  </div>
  <div
    v-if="props.group?.restaurants?.length > 0"
    class="grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))]"
  >
    <RestaurantCard
      v-for="restaurant in props.group.restaurants"
      :key="restaurant.id"
      :restaurant="restaurant"
    />
  </div>
  <div v-else class="text-center py-10">
    <p class="font-semibold text-lg">No restaurants in this list yet…</p>
  </div>
</template>
