<template>
  <nav v-if="!route.meta.hideNavbar" class="bg-base-200 text-primary">
    <div class="navbar bg-base-200 shadow-sm gap-6 inset-0">
      <div class="logo w-15 h-15 m-1 cursor-pointer" @click="router.push('/')">
        <img src="../assets/ufood.svg" alt="logo" />
      </div>
      <div class="flex-1">
        <ul class="flex items-center gap-6">
          <li>
            <router-link to="/">Home</router-link>
          </li>
        </ul>
      </div>
      <div class="flex gap-2">
        <div
          class="relative"
          @keydown.up.prevent="navigateUp"
          @keydown.down.prevent="navigateDown"
          @keydown.enter.prevent="selectItem"
        >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search"
            class="input border select-primary text-black placeholder:text-gray-700"
            @focus="searchFocused = true"
            @blur="searchFocused = false"
          />
          <ul
            v-if="searchQuery.length > 0 && searchFocused"
            class="absolute top-10 left-0 bg-base-200 border rounded-md w-60 max-h-60 overflow-y-auto z-1000"
          >
            <li
              v-for="(suggestion, index) in suggestions"
              :key="suggestion.id"
              @mousedown="gotToRestaurant(suggestion.id)"
              :class="{ 'bg-gray-400': index === selectIndex }"
              class="p-2 hover:bg-gray-400 cursor-pointer text-gray-700"
            >
              {{ suggestion.name }}
            </li>
            <li v-if="suggestions.length === 0" class="p-2 text-gray-500">No results found.</li>
          </ul>
        </div>

        <div v-if="userStore.isLoggedIn" class="dropdown dropdown-end">
          <div
            tabindex="0"
            role="button"
            class="btn btn-ghost btn-circle avatar border-2 border-transparent focus:border-primary transition-all"
          >
            <div class="w-10 rounded-full">
              <img alt="User Menu" :src="userImg" />
            </div>
          </div>
          <ul
            tabindex="-1"
            class="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-52 p-2 border"
          >
            <li class="px-4 py-3 pointer-events-none">
              <div class="flex flex-col p-0">
                <span class="font-bold text-base">{{ userStore.name }}</span>
                <span class="text-xs text-base-content">{{ userStore.email }}</span>
              </div>
            </li>
            <div class="divider my-0 h-0" />

            <li>
              <RouterLink class="justify-between" to="/user" @click="closeMenu()">
                User Profile
              </RouterLink>
            </li>
            <li>
              <a @click="handleLogout">Log out</a>
            </li>
          </ul>
        </div>
        <RouterLink v-else to="/login" class="btn btn btm-ghost">Log in</RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import restaurantsData from '@/data/restaurants.json'
import { userStore } from '@/stores/userStore'
import Cookies from 'js-cookie'

const userImg = ref('https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp')
const router = useRouter()
const route = useRoute()
const searchQuery = ref('')
const searchFocused = ref(false)
const restaurants = restaurantsData.items ?? []

const selectIndex = ref(-1)

watch(searchQuery, () => {
  selectIndex.value = -1
})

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

const selectItem = () => {
  if (selectIndex.value !== -1) {
    const restaurantId = suggestions.value[selectIndex.value].id
    gotToRestaurant(restaurantId)
  }
}

const suggestions = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  return restaurants
    .filter((restaurant) => restaurant.name.toLowerCase().includes(query))
    .slice(0, 5)
})

const gotToRestaurant = (restaurantId) => {
  searchQuery.value = ''
  router.push({ path: `/restaurant/${restaurantId}` })
}

const handleLogout = () => {
  userStore.clearUser()
  Cookies.remove('token')
  router.push({ name: 'Login' })
}

const closeMenu = () => {
  document.activeElement?.blur()
}
</script>
