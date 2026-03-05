<template>
  <dialog ref="favoriteModal" id="favoriteModal" class="modal">
    <div class="modal-box pt-10">
      <form method="dialog">
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
      </form>
      <ul class="list bg-base-100 rounded-box shadow-md">
        <li
          class="list-row flex justify-between items-center"
          v-for="favorite in favorites"
          :key="favorite.id"
        >
          <div>{{ favorite.name }}</div>
          <button class="btn btn-circle btn-ghost full" @click="favoriteClicked(favorite)">
            <Heart size="1.25rem" stroke-width="1" :fill="favorite.inFavorite ? 'red' : 'none'" />
          </button>
        </li>
      </ul>
    </div>
  </dialog>
</template>

<script setup>
import { ref } from 'vue'
import { Heart } from 'lucide-vue-next'
const favoriteModal = ref(null)

const emit = defineEmits(['addToFavorite', 'removeFromFavorite'])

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

defineExpose({
  openFavoriteModal,
})
</script>
<style scoped></style>
