<script setup>
defineProps(['hours'])
</script>

<template>
  <div class="card card-lg card-border shadow-md min-w-3xs">
    <div class="card-body text-primary">
      <h1 class="card-title">Opening Hours</h1>
      <div class="grid grid-cols-2 gap-y-1 gap-x-3">
        <template v-for="(hour, day) in hours" :key="day">
          <span class="font-medium capitalize">{{ day }}</span>
          <span class="text-right">{{ hour ?? 'Closed' }}</span>
        </template>
      </div>
    </div>
  </div>
</template>
