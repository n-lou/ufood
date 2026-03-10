<script setup>
import { onMounted, ref, computed } from 'vue'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import { getRestaurants } from '@/services/restaurants.service.js'
import { useModalAddVisit } from '@/composables/useModalAddVisit.js'

const {
  isAddVisitModalOpen,
  addVisitRestaurantId,
  addVisitRestaurantName,
  openAddVisitModal,
  closeAddVisitModal,
  ModalAddVisit,
  submit,
} = useModalAddVisit()

const handleOpenAddVisitModal = (restaurantId, restaurantName) => {
  openAddVisitModal({ restaurantId, restaurantName })
}

const refreshVisitTriggers = ref({})

const handleSubmit = async (formData) => {
  const result = await submit(formData)
  if (result && !result.error && addVisitRestaurantId.value) {
    refreshVisitTriggers.value = {
      ...refreshVisitTriggers.value,
      [addVisitRestaurantId.value]: Date.now(),
    }
  }
}

const restaurants = ref([])
const loadingRestaurants = ref(true)

const price = ref('')
const foodType = ref('')

const loadRestaurantsData = async () => {
  try {
    loadingRestaurants.value = true
    const response = await getRestaurants({ limit: 200 })
    restaurants.value = response.data.items
  } catch (error) {
    console.error('Failed to load restaurants:', error)
  } finally {
    loadingRestaurants.value = false
  }
}

const restaurantsList = computed(() => {
  return restaurants.value.filter((item) => {
    const matchPrice = price.value ? item.price_range === price.value : true

    const matchFood = foodType.value ? item.genres.includes(foodType.value) : true

    return matchPrice && matchFood
  })
})

onMounted(async () => {
  loadRestaurantsData()
})
</script>

<template>
  <div>
    <h1 class="text-5xl font-bold my-4 text-primary text-center">uFood</h1>
    <p class="text-neutral text-lg text-center">Find the best restaurants in your area</p>
    <div class="my-4 border-b-2 border-primary w-1/2 mx-auto"></div>
    <div class="my-4 px-5 flex flex-col gap-4 items-center justify-center">
      <SearchBar
        :searchRestaurants="true"
        :searchUsers="false"
        :textHint="'Search for a restaurant'"
        class="w-96"
      />
      <div class="filter-container flex flex-row gap-2 items-center justify-center self-stretch">
        <label for="price-filter" class="text-primary">Filter by Price: </label>
        <select id="price-filter" class="select select-primary" v-model="price">
          <option value>None</option>
          <option :value="1">$</option>
          <option :value="2">$$</option>
          <option :value="3">$$$</option>
          <option :value="4">$$$$</option>
          <option :value="5">$$$$$</option>
        </select>

        <label for="type-filter" class="text-primary">Filter by food Type: </label>
        <select id="foodType-filter" class="select select-primary" v-model="foodType">
          <option value>None</option>
          <option value="italien">italian</option>
          <option value="asiatique">asiatique</option>
          <option value="hamburgers">hamburgers</option>
          <option value="ambiance">ambiance</option>
          <option value="fast-food">fast-food</option>
        </select>
      </div>
      <div
        class="restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center w-full"
      >
        <div v-for="restaurant in restaurantsList" :key="restaurant.id">
          <RestaurantCard
            :restaurant="restaurant"
            :key="restaurant.id"
            :refreshVisitTrigger="refreshVisitTriggers[restaurant.id]"
            @openAddVisitModal="handleOpenAddVisitModal(restaurant.id, restaurant.name)"
          />
        </div>
      </div>
    </div>
    <ModalAddVisit
      v-if="isAddVisitModalOpen"
      :isAddVisitModalOpen="isAddVisitModalOpen"
      :addVisitRestaurantId="addVisitRestaurantId"
      :addVisitRestaurantName="addVisitRestaurantName"
      @close="closeAddVisitModal"
      @addVisit="handleSubmit"
    />
  </div>
</template>
