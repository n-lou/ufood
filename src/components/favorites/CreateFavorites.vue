<script setup>
import FavoritesTextModal from '@/components/favorites/FavoritesTextModal.vue'
import { FavoritesController } from '@/services/favorites.service.js'
import { userStore } from '@/stores/userStore.js'
import { ref } from 'vue'
const createModalRef = ref(null)
const newFavoriteName = ref('')
const MAX_LENGTH = 30

const emit = defineEmits(['created'])

const openCreateModal = () => {
  newFavoriteName.value = ''
  createModalRef.value.showModal()
}

const confirmCreate = async () => {
  try {
    if (newFavoriteName.value.trim()) {
      if (newFavoriteName.value.trim().length > MAX_LENGTH) {
        alert(`The name cannot be longer than ${MAX_LENGTH} characters.`)
        return
      }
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
        emit('created', newEntry)
        createModalRef.value.closeModal()
      }
    }
  } catch (error) {
    console.error('Error on favorites creation:', error)
    alert('Impossible to create the list, please try again later.')
  }
}

defineExpose({ openCreateModal })
</script>

<template>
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
</template>

<style scoped></style>
