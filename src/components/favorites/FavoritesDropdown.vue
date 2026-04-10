<script setup>
import FavoritesItem from '@/components/favorites/FavoritesItem.vue'
import Pagination from '@/components/Pagination.vue'

defineProps({
  favorites: { type: Array, default: () => [] },
  onLoadMore: {
    type: Function,
    default: () => {},
    required: true,
  },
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

      <Pagination :loadMore="onLoadMore" :view-more-text="'View more'" :page-size="10">
        <li v-for="(favorite, index) in favorites" :key="index">
          <FavoritesItem
            :favorite="favorite"
            @open="emit('open', favorite)"
            @rename="emit('rename', favorite)"
            @delete="emit('delete', favorite.id)"
          />
        </li>
      </Pagination>
    </ul>
  </div>
</template>
