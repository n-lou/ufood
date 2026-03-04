<script setup>
import { ref, onMounted } from 'vue'
import { FavoritesController } from '@/services/favorites.service.js'
import { userStore } from '@/stores/userStore.js'
import { getUserInfo } from '@/services/auth.service.js'
import FavoritesTextModal from '@/components/favorites/FavoritesTextModal.vue'
import FavoritesListModal from '@/components/favorites/FavoritesListModal.vue'
import FavoritesDropdown from '@/components/favorites/FavoritesDropdown.vue'

const emit = defineEmits(['update:favorites'])

const favorites = ref([])
const createModalRef = ref(null)
const newFavoriteName = ref('')
const renameFavorite = ref('')
const renameTarget = ref(null)
const renameModalRef = ref(null)
const listModalRef = ref(null)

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
        createModalRef.value.closeModal()
      }
    } catch (error) {
      console.error('Error on favorites creation:', error)
      alert('Impossible to create the list, please try again later.')
    }
  }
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
          renameModalRef.value.closeModal()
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
    <FavoritesDropdown
      :favorites="favorites"
      @create="openCreateModal"
      @open="listModalRef.openListModal($event)"
      @delete="deleteFavorite"
      @rename="openRenameModal"
    />
  </div>

  <FavoritesTextModal
    ref="createModalRef"
    modal-title="Create a new favorite list"
    :modal-model="newFavoriteName"
    modal-action-label="Create"
    @confirm="
      (val) => {
        newFavoriteName = val
        confirmCreate()
      }
    "
  />

  <FavoritesTextModal
    ref="renameModalRef"
    modal-title="Rename favorites list"
    :modal-model="renameFavorite"
    modal-action-label="Rename"
    @confirm="
      (val) => {
        renameFavorite = val
        updateFavorite()
      }
    "
  />

  <FavoritesListModal ref="listModalRef" />
</template>

<style scoped></style>
