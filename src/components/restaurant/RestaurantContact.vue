<script setup>
import { MapPin, Phone } from 'lucide-vue-next'
defineProps(['address', 'tel', 'coordinates'])
</script>

<template>
  <div class="card card-lg card-border h-fit shadow-md text-primary">
    <div class="card-body text-primary break-words w-60">
      <div class="flex items-start gap-3">
        <MapPin :size="18" class="mt-0.5 flex-shrink-0" />
        <a
          :href="`https://www.openstreetmap.org/directions?from=&to=${coordinates[1]},${coordinates[0]}`"
          target="_blank"
          class="text-sm link"
          >{{ address }}</a
        >
      </div>
      <div class="flex items-center gap-3 mt-3">
        <Phone :size="18" class="flex-shrink-0" />
        <a :href="`tel:${tel}`" class="text-sm link">{{ tel }}</a>
      </div>
    </div>
  </div>
</template>
