<script setup>
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import { removeRestaurantFromFavorites as removeRestaurantFromFavoritesApi } from '@/services/favorites.service.js'
import { userStore } from '@/stores/userStore.js'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const isOtherUser = computed(
  () => String(route.params.id) !== String(userStore.userId) && userStore.userId !== null,
)

const props = defineProps({
  group: { type: Object, default: null },
})

const emit = defineEmits(['restaurant-removed'])

const removeRestaurant = async (restaurantId) => {
  try {
    await removeRestaurantFromFavoritesApi(props.group.id, restaurantId)
    emit('restaurant-removed', restaurantId)
  } catch (error) {
    console.error('Error removing restaurant from favorites:', error)
    alert('Impossible to remove restaurant from favorites. Please try again later.')
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-primary">{{ props.group?.title ?? 'Favorites' }}</h2>
    </div>
    <div
      v-if="props.group?.restaurants?.length > 0"
      class="grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))]"
    >
      <div
        v-for="restaurant in props.group.restaurants"
        :key="restaurant.id"
        class="flex flex-col gap-2"
      >
        <RestaurantCard :restaurant="restaurant" :hideAddVisitButton="true" />
        <button
          class="btn btn-sm btn-outline btn-error w-full mt-1"
          v-if="!isOtherUser"
          @click="removeRestaurant(restaurant.id)"
        >
          Remove from favorites
        </button>
      </div>
    </div>
    <div v-else class="text-center py-10">
      <p class="font-semibold text-lg">No restaurants in this list yet…</p>
    </div>
  </div>
</template>
