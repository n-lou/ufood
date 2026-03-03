<script setup>
import { ref, onMounted, nextTick } from 'vue'
import FavoritesGroup from '@/components/favorites/FavoritesGroup.vue'
import { FavoritesController } from '@/services/favorites.service.js'
import { getRestaurant } from '@/services/restaurants.service.js'
import { userStore } from '@/stores/userStore.js'
import { getUserInfo } from '@/services/auth.service.js'

const emit = defineEmits(['update:favorites'])

const favorites = ref([])
const createModalRef = ref(null)
const newFavoriteName = ref('')
const listModalRef = ref(null)
const selectedGroup = ref(null)
const renameFavorite = ref('')
const renameTarget = ref(null)
const renameModalRef = ref(null)

const loadFavorites = async (userId) => {
  const res = await FavoritesController.getFavorites(userId)
  const data = res?.data
  if (data && data.items) {
    favorites.value = data.items
      .filter((item) => String(item.owner?.id) === String(userId))
      .map((item) => ({
        id: item.id,
        title: item.name || 'Untitled List',
        restaurants: item.restaurants ?? [],
      }))
    emit('update:favorites', favorites.value)
  }
}

onMounted(async () => {
  let userId = userStore.userId

  if (!userId) {
    try {
      const res = await getUserInfo()
      userStore.setUser(res.data)
      userId = userStore.userId
    } catch {
      return
    }
  }

  await loadFavorites(userId)
})

const openCreateModal = () => {
  newFavoriteName.value = ''
  createModalRef.value.showModal()
}

const confirmCreate = async () => {
  if (newFavoriteName.value.trim()) {
    try {
      const res = await FavoritesController.createFavorites(
        newFavoriteName.value.trim(),
        userStore.userId,
      )
      const newListFromApi = res?.data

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

const openListModal = async (favorite) => {
  selectedGroup.value = null

  const res = await FavoritesController.getFavoriteID(favorite.id)
  const fullList = res?.data

  if (fullList) {
    const restaurantDetails = await Promise.all(
      (fullList.restaurants ?? []).map(async (r) => {
        try {
          const detail = await getRestaurant(r.id)
          return detail.data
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

const deleteFavorite = async (favoriteId) => {
  try {
    await FavoritesController.deleteFavorite(favoriteId)
    favorites.value = favorites.value.filter((f) => f.id !== favoriteId)
    emit('update:favorites', favorites.value)
  } catch (error) {
    console.error('Error deleting favorite:', error)
    alert('Impossible to delete the list, please try again later.')
  }
}

const updateFavorite = async () => {
  try {
    if (renameFavorite.value.trim()) {
      const rest = await FavoritesController.updateFavorite(
        renameTarget.value.id,
        renameFavorite.value.trim(),
      )
      const updatedList = rest?.data
      if (updatedList) {
        const index = favorites.value.findIndex((f) => f.id === renameTarget.value.id)
        if (index !== -1) {
          favorites.value[index].title = updatedList.name
          emit('update:favorites', favorites.value)
          renameModalRef.value.close()
        }
      }
    }
  } catch (error) {
    console.error('Error updating favorite:', error)
    alert('Impossible to rename the list, please try again later.')
  }
}

const openRenameModal = (favorite) => {
  renameFavorite.value = favorite.title
  renameTarget.value = favorite
  renameModalRef.value.showModal()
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
          <div class="flex items-center justify-between w-full pr-1">
            <a class="text-primary flex-1" @click="openListModal(favorite)">{{ favorite.title }}</a>
            <button
              class="btn btn-ghost btn-xs text-primary hover:text-primary-focus p-1 ml-1"
              @click.stop="openRenameModal(favorite)"
            >
              rename
            </button>
            <button
              class="btn btn-ghost btn-xs text-red-500 hover:text-red-700 p-1 ml-1"
              @click.stop="deleteFavorite(favorite.id)"
            >
              🗑️
            </button>
          </div>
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
        <form method="dialog">
          <button class="btn">Cancel</button>
        </form>
        <button type="button" class="btn btn-primary" @click="confirmCreate">Create</button>
      </div>
    </div>
  </dialog>

  <dialog ref="renameModalRef" class="modal">
    <div class="modal-box">
      <h3 class="text-lg font-bold">Rename favorites list</h3>
      <input
        v-model="renameFavorite"
        type="text"
        placeholder="List name..."
        class="input input-bordered w-full mt-4"
        @keyup.enter="updateFavorite"
      />
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Cancel</button>
        </form>
        <button type="button" class="btn btn-primary" @click="updateFavorite">rename</button>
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
