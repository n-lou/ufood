<script setup>
import { computed, ref } from 'vue'
import FavoritesGroup from '@/components/favorites/FavoritesGroup.vue'

const props = defineProps({
  favorites: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:favorites'])

const favorites = computed(() => props.favorites)

const createModalRef = ref(null)
const newFavoriteName = ref('')

const openCreateModal = () => {
  newFavoriteName.value = ''
  createModalRef.value.showModal()
}

const confirmCreate = () => {
  if (newFavoriteName.value.trim()) {
    const newList = [
      ...(props.favorites || []),
      { title: newFavoriteName.value.trim(), restaurants: [] },
    ]
    emit('update:favorites', newList)
    createModalRef.value.close()
  }
}

const listModalRef = ref(null)
const selectedGroup = ref(null)

const openListModal = (favorite) => {
  selectedGroup.value = favorite
  listModalRef.value.showModal()
}
</script>

<template>
  <div class="favorites-manager">
    <div class="dropdown">
      <div tabindex="0" role="button" class="btn bg-primary text-white m-1">Favorites</div>
      <ul
        tabindex="-1"
        class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
      >
        <li>
          <a class="text-base" @click="openCreateModal">Create new favorite list</a>
        </li>
        <div class="divider my-0 h-0" />
        <li v-for="(favorite, index) in favorites" :key="index">
          <a class="text-primary" @click="openListModal(favorite)">{{ favorite.title }}</a>
        </li>
      </ul>
    </div>
  </div>

  <dialog ref="createModalRef" class="modal">
    <div class="modal-box">
      <h3 class="text-lg font-bold">Create a new favorite list</h3>
      <input
        v-model="newFavoriteName"
        type="text"
        placeholder="List name..."
        class="input input-bordered w-full mt-4"
        @keyup.enter="confirmCreate"
      />
      <div class="modal-action">
        <button class="btn btn-primary mr-2" @click="confirmCreate">Create</button>
        <form method="dialog">
          <button class="btn">Cancel</button>
        </form>
      </div>
    </div>
  </dialog>

  <dialog ref="listModalRef" class="modal">
    <div class="modal-box w-11/12 max-w-4xl">
      <form method="dialog" class="flex justify-end">
        <button class="btn btn-ghost btn-sm">✕</button>
      </form>
      <FavoritesGroup :group="selectedGroup" />
    </div>
    <form method="dialog" class="modal-backdrop">
      <button>close</button>
    </form>
  </dialog>
</template>

<style scoped></style>
