<script setup>
import { ref, onMounted, nextTick } from 'vue'
import FavoritesGroup from '@/components/favorites/FavoritesGroup.vue'
import { FavoritesController } from '@/services/apiFavorites.js'
import user from '@/data/user.json'
import { getRestaurant } from '@/services/restaurants.service.js'

const emit = defineEmits(['update:favorites'])

const favorites = ref([])

onMounted(async () => {
  const data = await FavoritesController.getFavorites(user.id)
  if (data && data.items) {
    favorites.value = data.items
      .filter((item) => String(item.owner?.id) === String(user.id))
      .map((item) => ({
        id: item.id,
        title: item.name || 'Untitled List',
        restaurants: item.restaurants ?? [],
      }))
    emit('update:favorites', favorites.value)
  }
})

const createModalRef = ref(null)
const newFavoriteName = ref('')

const openCreateModal = () => {
  newFavoriteName.value = ''
  createModalRef.value.showModal()
}

const confirmCreate = async () => {
  if (newFavoriteName.value.trim()) {
    try {
      const newListFromApi = await FavoritesController.createFavorites(
        newFavoriteName.value.trim(),
        user.email,
      )

      if (newListFromApi) {
        const newEntry = {
          id: newListFromApi.id,
          title: newListFromApi.name,
          restaurants: newListFromApi.restaurants ?? [],
        }
        favorites.value = [...favorites.value, newEntry]
        emit('update:favorites', favorites.value)
        createModalRef.value.close()
      }
    } catch (error) {
      console.error('Error on favorites creation:', error)
      alert('Impossible to create the list, please try again later.')
    }
  }
}

const listModalRef = ref(null)
const selectedGroup = ref(null)

const openListModal = async (favorite) => {
  selectedGroup.value = null

  const fullList = await FavoritesController.getFavoriteID(favorite.id)

  if (fullList) {
    const restaurantDetails = await Promise.all(
      (fullList.restaurants ?? []).map(async (r) => {
        try {
          const res = await getRestaurant(r.id)
          return res.data
        } catch {
          return r
        }
      }),
    )

    selectedGroup.value = {
      id: fullList.id,
      title: fullList.name,
      restaurants: restaurantDetails,
    }
  } else {
    selectedGroup.value = favorite
  }

  await nextTick()
  listModalRef.value?.showModal()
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
      <FavoritesGroup v-if="selectedGroup" :group="selectedGroup" />
    </div>
    <form method="dialog" class="modal-backdrop">
      <button>close</button>
    </form>
  </dialog>
</template>

<style scoped></style>
