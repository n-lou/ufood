<script setup>
const props = defineProps(['priceRange'])
// Generate a string of dollar signs based on the priceRange prop
const priceRangeString = '$'.repeat(props.priceRange)
</script>

<template>
  <div class="badge badge-lg badge-outline badge-primary">{{ priceRangeString }}</div>
</template>
