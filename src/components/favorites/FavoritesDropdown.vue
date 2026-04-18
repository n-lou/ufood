<script setup>
import FavoritesItem from '@/components/favorites/FavoritesItem.vue'
import Pagination from '@/components/Pagination.vue'
import { userStore } from '@/stores/userStore.js'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const isOtherUser = computed(
  () => String(route.params.id) !== String(userStore.userId) && userStore.userId !== null,
)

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
      <li v-if="!isOtherUser">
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
        <div v-if="favorites.length === 0">
          <div class="text-center py-10">
            <p class="font-semibold text-lg">No favorites lists yet…</p>
          </div>
        </div>
      </Pagination>
    </ul>
  </div>
</template>
