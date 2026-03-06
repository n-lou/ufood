<template>
  <dialog ref="favoriteModal" id="favoriteModal" class="modal">
    <div class="modal-box">
      <form method="dialog">
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
      </form>
      <div v-if="favorites.length === 0" class="text-center py-10">
        <p class="text-gray-500">No favorites found. Start your first list here!</p>
        <button class="btn btn-primary" @click="handleCreateFavorite">create a liste</button>
      </div>
      <ul v-else class="list bg-base-100 rounded-box shadow-md">
        <li
          class="list-row flex justify-between items-center gap-1 shadow-sm"
          v-for="favorite in favorites"
          :key="favorite.id"
        >
          <div>{{ favorite.name }}</div>
          <button class="btn btn-circle btn-ghost full" @click="favoriteClicked(favorite)">
            <Heart
              size="1.25rem"
              stroke-width="1"
              v-if="favorite.inFavorite"
              :fill="'red'"
              :color="'red'"
            />
            <Heart size="1.25rem" stroke-width="1" v-else />
          </button>
        </li>
      </ul>
    </div>
    <CreateFavoriteForm ref="createFormRef" @created="handleFavoriteCreated" />
    <form method="dialog" class="modal-backdrop">
      <span @click="closeModal()"></span>
    </form>
  </dialog>
</template>

<script setup>
import { ref } from 'vue'
import { Heart } from 'lucide-vue-next'
import CreateFavoriteForm from '@/components/favorites/CreateFavorites.vue'

const favoriteModal = ref(null)
const createFormRef = ref(null)

const emit = defineEmits(['addToFavorite', 'removeFromFavorite', 'favoritesUpdated'])

/* const props =  */ defineProps({
  favorites: Array,
})

const favoriteClicked = (favorite) => {
  if (favorite.inFavorite) removeFromFavorite(favorite.id)
  else addToFavorite(favorite.id)
}

const addToFavorite = (id) => {
  emit('addToFavorite', id)
}
const removeFromFavorite = (id) => {
  emit('removeFromFavorite', id)
}
const openFavoriteModal = () => {
  favoriteModal.value?.showModal()
}

const closeModal = () => {
  favoriteModal.value?.close()
}

const handleCreateFavorite = () => {
  createFormRef.value?.openCreateModal()
}

const handleFavoriteCreated = (newFavorite) => {
  emit('favoritesUpdated', newFavorite)
}

defineExpose({
  openFavoriteModal,
})
</script>
<style scoped></style>
