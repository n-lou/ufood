<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { userStore } from '@/stores/userStore'
import Cookies from 'js-cookie'
import SearchBar from './SearchBar.vue'

const userImg = ref('https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp')
const router = useRouter()
const route = useRoute()

const handleLogout = () => {
  userStore.clearUser()
  Cookies.remove('token')
  router.push({ name: 'Login' })
}

const closeMenu = () => {
  document.activeElement?.blur()
}
</script>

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
        <SearchBar :searchRestaurants="true" :searchUsers="true" />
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
              <RouterLink
                class="justify-between"
                :to="`/user/${userStore.userId}`"
                @click="closeMenu()"
              >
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
