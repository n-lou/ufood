<script setup>
import FavoritesGroup from '@/components/favorites/FavoritesGroup.vue'
import { FavoritesController } from '@/services/favorites.service.js'

import { ref, nextTick } from 'vue'
import { getRestaurant } from '@/services/restaurants.service.js'

const listModalRef = ref(null)
const selectedGroup = ref(null)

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

defineExpose({ openListModal })
</script>

<template>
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
