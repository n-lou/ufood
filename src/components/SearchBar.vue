<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { getRestaurants } from '@/services/restaurants.service.js'
import { getUsers } from '@/services/users.service.js'
import { User, Store } from 'lucide-vue-next'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps({
  searchRestaurants: {
    type: Boolean,
    required: true,
  },
  searchUsers: {
    type: Boolean,
    required: true,
  },
  textHint: {
    type: String,
    required: false,
  },
})

const searchQuery = ref('') // The current search input value
const searchFocused = ref(false) // Whether the search input is focused
const selectIndex = ref(-1) // Index of the currently highlighted suggestion
const router = useRouter() // Vue Router instance for navigation

const restaurants = ref([]) // List of restaurants loaded from the API
const loadingRestaurants = ref(true) // Whether the restaurants data is still loading

const users = ref([]) // List of users loaded from the API
const loadingUsers = ref(true) // Whether the users data is still loading

onMounted(async () => {
  loadRestaurantsData()
  loadUsersData()
})

const loadRestaurantsData = async () => {
  try {
    const response = await getRestaurants({ limit: 200 })
    restaurants.value = response.data.items
  } catch (error) {
    console.error('Failed to load restaurants:', error)
  } finally {
    loadingRestaurants.value = false
  }
}

const loadUsersData = async () => {
  try {
    const response = await getUsers({ limit: 10000 })
    users.value = response.data.items
  } catch (error) {
    console.error('Failed to load users:', error)
  } finally {
    loadingUsers.value = false
  }
}

// Reset selection index when search query changes
watch(searchQuery, () => {
  selectIndex.value = -1
})

// Navigate through suggestions with arrow keys
const navigateUp = () => {
  if (selectIndex.value > 0) {
    selectIndex.value--
  }
}

const navigateDown = () => {
  if (selectIndex.value < suggestions.value.length - 1) {
    selectIndex.value++
  }
}

// Select the highlighted suggestion
const handleSelectItem = (suggestion = null) => {
  let selected
  if (suggestions.value.length === 1) {
    selected = suggestions.value[0]
  } else {
    selected = suggestion ?? suggestions.value[selectIndex.value]
  }

  if (selected) {
    if (selected.type === 'restaurant') {
      goToRestaurant(selected.id)
    } else if (selected.type === 'user') {
      goToUser(selected.id)
    }
    searchQuery.value = ''
  }
}

// Navigate to the restaurant page
const goToRestaurant = (restaurantId) => {
  router.push({ path: `/restaurant/${restaurantId}` })
}

// Navigate to the user page
const goToUser = (userId) => {
  router.push({ path: `/user/${userId}` })
}

// Filter restaurants based on search query
const suggestions = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  const suggestions = []

  if (query === '') {
    return []
  }

  if (props.searchRestaurants) {
    const matches = restaurants.value
      .filter((restaurant) => restaurant.name.toLowerCase().startsWith(query))
      .slice(0, 5)
      .map((restaurant) => ({ ...restaurant, type: 'restaurant' }))

    suggestions.push(...matches)
  }

  if (props.searchUsers) {
    const matches = users.value
      .filter((user) => user.name.toLowerCase().startsWith(query))
      .slice(0, 5)
      .map((user) => ({ ...user, type: 'user' }))

    suggestions.push(...matches)
  }

  suggestions.sort((a, b) => a.name.length - b.name.length)

  return suggestions.slice(0, 5)
})

// Compute the ghost text for autocomplete
const ghostText = computed(() => {
  if (suggestions.value.length === 0) {
    return ''
  }

  const firstSuggestion = suggestions.value[0].name
  const query = searchQuery.value

  if (firstSuggestion.toLowerCase().startsWith(query.toLowerCase())) {
    return firstSuggestion.substring(query.length)
  }

  return ''
})

// Complete the search query with the ghost text
const complete = () => {
  searchQuery.value = suggestions.value[0].name
}
</script>

<template>
  <div
    class="relative"
    data-testid="search-bar"
    @keydown.up.prevent="navigateUp"
    @keydown.down.prevent="navigateDown"
    @keydown.enter.prevent="handleSelectItem()"
    @keydown.tab.prevent="complete()"
  >
    <div
      class="input border-transparent bg-transparent px-1 absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden z-10"
    >
      <span class="text-transparent">{{ searchQuery }}</span>
      <span class="text-gray-400/50">{{ ghostText }}</span>
    </div>
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="textHint ?? 'Search'"
      class="input border select-primary text-black placeholder:text-gray-700"
      @focus="searchFocused = true"
      @blur="searchFocused = false"
      v-bind="$attrs"
      data-testid="search-input"
    />
    <ul
      v-if="searchQuery.length > 0 && searchFocused"
      v-bind="$attrs"
      class="absolute top-10 left-0 bg-base-200 border rounded-md w-60 max-h-60 overflow-y-auto z-1000"
    >
      <li v-if="loadingRestaurants" class="flex p-2 text-gray-500 items-center justify-center">
        <span class="loading loading-ring loading-lg text-primary"></span>
      </li>
      <li v-else-if="suggestions.length === 0" class="p-2 text-gray-500">No results found.</li>
      <li
        v-else
        v-for="(suggestion, index) in suggestions"
        :key="suggestion.id"
        @mousedown="handleSelectItem(suggestion)"
        :class="{ 'bg-gray-400': index === selectIndex }"
        class="p-2 hover:bg-gray-400 cursor-pointer text-gray-700"
      >
        <div class="flex flex-row">
          <span class="mr-2" v-if="searchRestaurants && searchUsers">
            <User v-if="suggestion.type === 'user'" class="text-accent" />
            <Store v-else-if="suggestion.type === 'restaurant'" class="text-primary" />
          </span>
          <span>
            {{ suggestion.name }}
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>
