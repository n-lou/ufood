<script setup>
defineProps(['genres'])
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <div
      v-for="(genre, index) in genres"
      :key="index"
      class="badge badge-lg badge-outline badge-primary capitalize"
    >
      {{ genre }}
    </div>
  </div>
</template>
