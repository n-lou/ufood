<script setup>
defineProps(['hours'])
</script>

<template>
  <div class="card w-fit shadow-sm">
    <div class="card-body text-primary">
      <h1 class="card-title">Heures d'ouverture</h1>
      <div class="grid grid-cols-2 gap-y-1 gap-x-3">
        <!-- <template v-for="(hour, day) in hours" :key="day">
          <span class="font-medium capitalize">{{ day }}</span>
          <span class="text-right">{{ hour ?? 'Closed' }}</span>
        </template> -->
        <span>Dimanche</span>
        <span class="text-right">{{ hours.sunday ?? 'Fermé' }}</span>

        <span>Lundi</span>
        <span class="text-right">{{ hours.monday ?? 'Fermé' }}</span>

        <span>Mardi</span>
        <span class="text-right">{{ hours.tuesday ?? 'Fermé' }}</span>

        <span>Mercredi</span>
        <span class="text-right">{{ hours.wednesday ?? 'Fermé' }}</span>

        <span>Jeudi</span>
        <span class="text-right">{{ hours.thursday ?? 'Fermé' }}</span>

        <span>Vendredi</span>
        <span class="text-right">{{ hours.friday ?? 'Fermé' }}</span>

        <span>Samedi</span>
        <span class="text-right">{{ hours.saturday ?? 'Fermé' }}</span>
      </div>
    </div>
  </div>
</template>
