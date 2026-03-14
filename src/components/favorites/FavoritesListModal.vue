<script setup>
import FavoritesGroup from '@/components/favorites/FavoritesGroup.vue'
import { getFavoriteById } from '@/services/favorites.service.js'

import { ref, nextTick } from 'vue'
import { getRestaurant } from '@/services/restaurants.service.js'

const listModalRef = ref(null)
const selectedGroup = ref(null)

const openListModal = async (favorite) => {
  selectedGroup.value = null

  const res = await getFavoriteById(favorite.id)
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

const handleRestaurantRemoved = (restaurantId) => {
  if (!selectedGroup.value) return
  selectedGroup.value.restaurants = selectedGroup.value.restaurants.filter(
    (restaurant) => restaurant.id !== restaurantId,
  )
}

defineExpose({ openListModal })
</script>

<template>
  <dialog ref="listModalRef" class="modal">
    <div class="modal-box w-11/12 max-w-4xl">
      <form method="dialog" class="flex justify-end">
        <button class="btn btn-ghost btn-sm">✕</button>
      </form>
      <FavoritesGroup
        v-if="selectedGroup"
        :group="selectedGroup"
        @restaurant-removed="handleRestaurantRemoved"
      />
    </div>
    <form method="dialog" class="modal-backdrop">
      <button>close</button>
    </form>
  </dialog>
</template>
