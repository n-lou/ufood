<script setup>
const props = defineProps({ userId: { type: [String, Number], default: null } })
import { ref, onMounted, watch, computed } from 'vue'
import {
  deleteFavorite as deleteFavoriteApi,
  updateFavorite as updateFavoriteApi,
} from '@/services/favorites.service.js'

import { getFavorites } from '@/services/users.service.js'
import { userStore } from '@/stores/userStore.js'
import { getUserInfo } from '@/services/auth.service.js'
import FavoritesTextModal from '@/components/favorites/FavoritesTextModal.vue'
import FavoritesListModal from '@/components/favorites/FavoritesListModal.vue'
import FavoritesDropdown from '@/components/favorites/FavoritesDropdown.vue'
import CreateFavoriteForm from '@/components/favorites/CreateFavorites.vue'

const emit = defineEmits(['update:favorites'])

const favorites = ref([])
const renameFavorite = ref('')
const renameTarget = ref(null)
const renameModalRef = ref(null)
const listModalRef = ref(null)
const createFormRef = ref(null)
const MAX_LENGTH = 30

const targetId = computed(() => props.userId || userStore.userId)

// const loadFavorites = async (userId) => {
//   const res = await getFavorites(userId, { limit: 1, page: 1 })
//   const data = res?.data
//   if (data && data.items) {
//     favorites.value = data.items
//       .filter((item) => String(item.owner?.id) === String(userId))
//       .map((item) => ({
//         id: item.id,
//         title: item.name || 'Untitled List',
//         restaurants: item.restaurants ?? [],
//       }))
//     emit('update:favorites', favorites.value)
//   }
// }
let pageUserId
onMounted(async () => {
  pageUserId = userStore.userId

  if (!pageUserId) {
    try {
      const res = await getUserInfo()
      userStore.setUser(res.data)
      pageUserId = userStore.userId
    } catch {
      return
    }
  }
  favorites.value = []
})

const deleteFavorite = async (favoriteId) => {
  try {
    await deleteFavoriteApi(favoriteId)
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
      if (renameFavorite.value.trim().length > MAX_LENGTH) {
        return alert(`The name cannot be longer than ${MAX_LENGTH} characters.`)
      }

      const rest = await updateFavoriteApi(renameTarget.value.id, renameFavorite.value.trim())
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

const handleFavoriteCreated = (newFavorite) => {
  favorites.value = [...favorites.value, newFavorite]
  emit('update:favorites', favorites.value)
}

const openCreateModal = () => {
  createFormRef.value.openCreateModal()
}
watch(
  targetId,
  async (newId) => {
    favorites.value = []
    pageUserId = newId
    emit('update:favorites', [])
  },
  { immediate: true },
)
const onLoadMore = async (page, limit) => {
  try {
    const res = await getFavorites(pageUserId, { limit, page })
    const newFavorites = res.data.items
      .filter((item) => String(item.owner?.id) === String(pageUserId))
      .map((item) => ({
        id: item.id,
        title: item.name || 'Untitled List',
        restaurants: item.restaurants ?? [],
      }))
      .filter((item) => !favorites.value.some((f) => String(f.id) === String(item.id)))
    let oldCount = favorites.value.length
    favorites.value = [...favorites.value, ...newFavorites]
    emit('update:favorites', favorites.value)
    return { nLoad: newFavorites.length, nMatch: favorites.value.length - oldCount }
  } catch (error) {
    console.error('Error loading favorites', error)
    return { nLoad: 0, nMatch: 0 }
  }
}
</script>

<template>
  <div class="favorites-manager">
    <FavoritesDropdown
      :key="targetId"
      :favorites="favorites"
      :onLoadMore="onLoadMore"
      @create="openCreateModal"
      @open="listModalRef.openListModal($event)"
      @delete="deleteFavorite"
      @rename="openRenameModal"
    />
    <CreateFavoriteForm ref="createFormRef" @created="handleFavoriteCreated" />
  </div>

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
