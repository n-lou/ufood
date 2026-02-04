<script setup>
import { computed } from 'vue'

const props = defineProps(['rating'])

// Compute the current rating rounded to the nearest 0.5
const currentRating = computed(() => {
  if (!props.rating) return 0
  return Math.round(props.rating * 2) / 2
})
</script>

<template>
  <div class="badge badge-lg badge-outline badge-accent flex gap-1 items-center">
    <p>{{ rating.toFixed(1) }}</p>
    <!-- <span style="user-select: none">{{ '⭐'.repeat(rating.toFixed(1)) }}</span> -->
    <div class="rating rating-sm rating-half items-center">
      <input
        type="radio"
        name="rating-11"
        class="rating-hidden"
        :checked="currentRating === 0"
        disabled
      />

      <input
        v-for="n in 10"
        :key="n"
        type="radio"
        name="rating-11"
        class="mask mask-star-2 bg-warning cursor-default"
        :class="n % 2 !== 0 ? 'mask-half-1' : 'mask-half-2'"
        :checked="currentRating === n / 2"
        disabled
      />
    </div>
  </div>
</template>
