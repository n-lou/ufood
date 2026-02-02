<script setup>
defineProps(['hours'])
</script>

<template>
  <div class="card card-lg card-border shadow-md min-w-3xs">
    <div class="card-body text-primary">
      <h1 class="card-title">Heures d'ouverture</h1>
      <div class="grid grid-cols-2 gap-y-1 gap-x-3">
        <!-- <template v-for="(hour, day) in hours" :key="day">
          <span class="font-medium capitalize">{{ day }}</span>
          <span class="text-right">{{ hour ?? 'Closed' }}</span>
        </template> -->
        <span class="font-medium">Dimanche</span>
        <span class="text-right">{{ hours.sunday ?? 'Fermé' }}</span>

        <span class="font-medium">Lundi</span>
        <span class="text-right">{{ hours.monday ?? 'Fermé' }}</span>

        <span class="font-medium">Mardi</span>
        <span class="text-right">{{ hours.tuesday ?? 'Fermé' }}</span>

        <span class="font-medium">Mercredi</span>
        <span class="text-right">{{ hours.wednesday ?? 'Fermé' }}</span>

        <span class="font-medium">Jeudi</span>
        <span class="text-right">{{ hours.thursday ?? 'Fermé' }}</span>

        <span class="font-medium">Vendredi</span>
        <span class="text-right">{{ hours.friday ?? 'Fermé' }}</span>

        <span class="font-medium">Samedi</span>
        <span class="text-right">{{ hours.saturday ?? 'Fermé' }}</span>
      </div>
    </div>
  </div>
</template>
