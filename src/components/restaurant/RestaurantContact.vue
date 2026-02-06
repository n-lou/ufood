<script setup>
import { MapPin, Phone } from 'lucide-vue-next'
defineProps(['address', 'tel', 'coordinates'])
</script>

<template>
  <div class="card card-lg card-border h-fit shadow-md">
    <div class="card-body wrap-break-word w-60">
      <div class="flex items-start gap-3">
        <MapPin :size="18" class="mt-0.5 shrink-0" />
        <a
          :href="`https://www.openstreetmap.org/?mlat=${coordinates[1]}&mlon=${coordinates[0]}#map=18/${coordinates[1]}/${coordinates[0]}`"
          target="_blank"
          class="text-sm link text-primary"
          >{{ address }}</a
        >
      </div>
      <div class="flex items-center gap-3 mt-3">
        <Phone :size="18" class="shrink-0" />
        <a :href="`tel:${tel}`" class="text-sm link text-primary">{{ tel }}</a>
      </div>
    </div>
  </div>
</template>
