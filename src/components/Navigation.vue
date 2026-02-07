<template>
  <nav class="bg-base-200 text-primary">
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
            @blur="unFocusSearch"
          />
          <ul
            v-if="searchQuery.length > 0 && searchFocused"
            class="absolute top-10 left-0 bg-base-200 border rounded-md w-60 max-h-60 overflow-y-auto z-1000"
          >
            <li
              v-for="(suggestion, index) in suggestions"
              :key="suggestion.id"
              @click="gotToRestaurant(suggestion.id)"
              :class="{ 'bg-gray-400': index === selectIndex }"
              class="p-2 hover:bg-gray-400 cursor-pointer text-gray-700"
            >
              {{ suggestion.name }}
            </li>
            <li v-if="suggestions.length === 0" class="p-2 text-gray-500">No results found.</li>
          </ul>
        </div>
        <div class="dropdown dropdown-end">
          <div
            tabindex="0"
            role="button"
            class="btn btn-ghost btn-circle avatar border-2 border-transparent focus:border-primary transition-all"
          >
            <div class="w-10 rounded-full">
              <img v-if="isLogin" alt="User Menu" :src="userImg" />
              <User v-else class="w-full h-full" />
            </div>
          </div>
          <ul
            tabindex="-1"
            class="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-52 p-2 border border-primary"
          >
            <li v-if="isLogin" class="px-4 py-3 pointer-events-none">
              <div class="flex flex-col p-0">
                <span class="font-bold text-base">{{ userName }}</span>
                <span class="text-xs text-base-content">{{ userEmail }}</span>
              </div>
            </li>
            <div v-if="isLogin" class="divider my-0 h-0" />

            <li v-if="isLogin">
              <a class="justify-between">
                <router-link to="/user"> User Profile </router-link>
              </a>
            </li>
            <li>
              <a v-if="isLogin" @click="logout">Logout</a>
              <a v-else @click="login">Login</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import restaurantsData from '@/data/restaurants.json'
import { User } from 'lucide-vue-next'

const userImg = ref('https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp')
const router = useRouter()
const searchQuery = ref('')
const searchFocused = ref(false)
const restaurants = restaurantsData.items ?? []

let selectIndex = ref(-1)

const unFocusSearch = () => {
  setTimeout(() => {
    searchFocused.value = false
  }, 200)
}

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

let isLogin = ref(true)
const userName = ref('John Doe')
const userEmail = ref('John.Doe@gmail.com')

const login = () => {
  isLogin.value = true
}

const logout = () => {
  isLogin.value = false
  router.push({ name: 'Home' })
}
</script>
