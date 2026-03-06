<script setup>
import FavoritesItem from '@/components/favorites/FavoritesItem.vue'

defineProps({
  favorites: { type: Array, default: () => [] },
})
const emit = defineEmits(['create', 'open', 'rename', 'delete'])
</script>
<template>
  <div class="dropdown">
    <div tabindex="0" role="button" class="btn bg-primary text-white m-1">Favorites</div>
    <ul
      tabindex="-1"
      class="dropdown-content menu bg-base-100 rounded-box z-1 min-w-60 w-max max-w-xs p-2 shadow-sm"
    >
      <li>
        <a class="text-base" @click="emit('create')">Create new favorite list</a>
      </li>
      <div class="divider my-0 h-0" />
      <li v-for="(favorite, index) in favorites" :key="index">
        <FavoritesItem
          :favorite="favorite"
          @open="emit('open', favorite)"
          @rename="emit('rename', favorite)"
          @delete="emit('delete', favorite.id)"
        />
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
