<script setup>
import { onMounted, ref, watch, computed, nextTick, createApp } from 'vue'
import RestaurantCard from '@/components/restaurant/RestaurantCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import Pagination from '@/components/Pagination.vue'
import { getRestaurants } from '@/services/restaurants.service.js'
import { useModalAddVisit } from '@/composables/useModalAddVisit.js'
import leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import router from '@/router'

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
const paginationRef = ref()
const pageSize = 20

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

const viewMode = ref('list')
const mapContainer = ref(null)
const leafletMap = ref(null)
const markers = ref([])
const markerApps = ref([])

// const loadRestaurantsData = async () => {
//   try {
//     loadingRestaurants.value = true
//     const response = await getRestaurants({ limit: 200 })
//     restaurants.value = response.data.items
//   } catch (error) {
//     console.error('Failed to load restaurants:', error)
//   } finally {
//     loadingRestaurants.value = false
//   }
// }

const restaurantsList = computed(() => {
  return restaurants.value.filter((item) => {
    const matchPrice = price.value ? item.price_range === price.value : true

    const matchFood = foodType.value ? item.genres.includes(foodType.value) : true

    return matchPrice && matchFood
  })
})
watch([foodType, price], async () => {
  if (restaurantsList.value.length < pageSize) {
    await paginationRef.value.forceLoadMore()
  }
})

watch(viewMode, async (mode) => {
  if (mode === 'map') {
    await nextTick()

    await initMap()

    setTimeout(() => {
      leafletMap.value?.invalidateSize()
      updateMapMarkers()
    }, 100)
  }
})

watch(restaurantsList, () => {
  if (viewMode.value === 'map') {
    updateMapMarkers()
  }
})

const initMap = async () => {
  await nextTick()

  if (!mapContainer.value) return

  if (leafletMap.value) return

  const centerOfTheUniverse = [46.78008805239253, -71.27655913471872]
  leafletMap.value = leaflet.map(mapContainer.value).setView(centerOfTheUniverse, 13)

  leaflet
    .tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: 'OpenStreetMap',
    })
    .addTo(leafletMap.value)
}

const updateMapMarkers = () => {
  if (!leafletMap.value) return

  markerApps.value.forEach((app) => app.unmount())
  markerApps.value = []

  markers.value.forEach((marker) => {
    leafletMap.value.removeLayer(marker)
  })
  markers.value = []

  restaurantsList.value.forEach((restaurant) => {
    const restaurantCoordinates = [
      restaurant.location.coordinates[1],
      restaurant.location.coordinates[0],
    ]

    const container = document.createElement('div')

    const app = createApp(RestaurantCard, {
      restaurant,
      refreshVisitTrigger: refreshVisitTriggers.value[restaurant.id],
      onOpenAddVisitModal: () => handleOpenAddVisitModal(restaurant.id, restaurant.name),
    })

    app.use(router)

    app.mount(container)

    const marker = leaflet
      .marker(restaurantCoordinates)
      .addTo(leafletMap.value)
      .bindPopup(container, {
        maxWidth: 300,
        minWidth: 250,
      })

    markers.value.push(marker)

    markerApps.value.push(app)
  })

  if (markers.value.length > 0) {
    const group = leaflet.featureGroup(markers.value)
    leafletMap.value.fitBounds(group.getBounds(), { padding: [50, 50] })
  }
}

const onLoadMore = async (page, pageSize) => {
  try {
    loadingRestaurants.value = true
    let oldMatch = restaurantsList.value.length
    const response = await getRestaurants({ limit: pageSize, page })
    restaurants.value = [...restaurants.value, ...response.data.items]
    return { nLoad: response.data.items.length, nMatch: restaurantsList.value.length - oldMatch }
  } catch (error) {
    console.error('Failed to load restaurants:', error)
    return { nLoad: 0, nMatch: 0 }
  } finally {
    loadingRestaurants.value = false
  }
}

onMounted(async () => {
  restaurants.value = []
})
</script>

<template>
  <div>
    <h1 class="text-5xl font-bold my-4 text-primary text-center">uFood</h1>
    <p class="text-neutral text-lg text-center">Find the best restaurants in your area</p>
    <div class="my-4 border-b-2 border-primary w-1/2 mx-auto"></div>
    <div class="my-4 px-5 flex flex-col gap-4 items-center justify-center">
      <div class="flex items-center gap-4 w-full max-w-3xl justify-center">
        <SearchBar
          :searchRestaurants="true"
          :searchUsers="false"
          :textHint="'Search for a restaurant'"
        />
        <div class="flex border border-primary rounded-lg overflow-hidden">
          <button
            class="px-4 py-2"
            :class="viewMode === 'list' ? 'bg-primary text-white' : 'bg-transparent text-primary'"
            @click="viewMode = 'list'"
          >
            List
          </button>
          <button
            class="px-4 py-2"
            :class="viewMode === 'map' ? 'bg-primary text-white' : 'bg-transparent text-primary'"
            @click="viewMode = 'map'"
          >
            Map
          </button>
        </div>
      </div>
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
      <Pagination
        ref="paginationRef"
        :loadMore="onLoadMore"
        :view-more-text="'View more restaurants'"
        :page-size="pageSize"
      >
        <template #default>
          <div
            v-if="restaurantsList.length === 0"
            class="text-primary text-center w-full h-fit text-xl"
          >
            No restaurants were found...
          </div>
          <div
            v-show="viewMode === 'list'"
            class="restaurant-container grid gap-4 grid-cols-[repeat(auto-fit,minmax(16rem,max-content))] justify-center w-full"
          >
            <div v-for="restaurant in restaurantsList" :key="restaurant.id">
              <RestaurantCard
                :restaurant="restaurant"
                :refreshVisitTrigger="refreshVisitTriggers[restaurant.id]"
                @openAddVisitModal="handleOpenAddVisitModal(restaurant.id, restaurant.name)"
              />
            </div>
          </div>
          <div
            v-show="viewMode === 'map'"
            class="w-full h-[500px] flex items-center justify-center border rounded-lg"
          >
            <!-- Leaflet map container (ratio 16:9 conservé au redimensionnement) -->
            <div ref="mapContainer" class="w-full h-full"></div>
          </div>
        </template>
      </Pagination>
      <!-- CARTE -->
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
