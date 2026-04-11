<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import { userStore } from '@/stores/userStore'
import Cookies from 'js-cookie'
import SearchBar from './SearchBar.vue'
import { connectGravatarByEmail, DEFAULT_AVATAR } from '@/services/gravatar.service'

const userImg = computed(() => userStore.avatarUrl || DEFAULT_AVATAR)
const router = useRouter()

const handleLogout = () => {
  userStore.clearUser()
  Cookies.remove('token')
  router.push({ name: 'Login' })
}

const closeMenu = () => {
  document.activeElement?.blur()
}

const showGravatarModal = ref(false)
const gravatarEmail = ref('')
const gravatarError = ref('')

const openGravatarModal = () => {
  gravatarEmail.value = userStore.email || ''
  gravatarError.value = ''
  showGravatarModal.value = true
  closeMenu()
}

const connectGravatar = () => {
  if (!gravatarEmail.value) return
  gravatarError.value = ''
  const { success, error } = connectGravatarByEmail(gravatarEmail.value)
  if (success) {
    showGravatarModal.value = false
  } else {
    gravatarError.value = error
  }
}
</script>

<template>
  <nav class="bg-base-200 text-primary" data-testid="navigation">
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
            data-testid="user-menu"
          >
            <div class="w-10 rounded-full">
              <img alt="User Menu" :src="userImg" @error="userStore.avatarUrl = null" />
            </div>
          </div>
          <ul
            tabindex="-1"
            class="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-52 p-2 border"
            data-testid="user-menu-dropdown"
          >
            <li class="px-4 py-3 pointer-events-none">
              <div class="flex flex-col p-0">
                <span class="font-bold text-base">{{ userStore.name }}</span>
                <span class="text-xs text-base-content">{{ userStore.email }}</span>
              </div>
            </li>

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
              <a @click="openGravatarModal">Connect Gravatar Profile</a>
            </li>
            <li>
              <a @click="handleLogout">Log out</a>
            </li>
          </ul>
        </div>
        <RouterLink v-else to="/login" class="btn btm-ghost">Log in</RouterLink>
      </div>
    </div>
  </nav>

  <!-- Gravatar Modal -->
  <div v-if="showGravatarModal" class="modal modal-open">
    <div class="modal-box">
      <h3 class="font-bold text-lg mb-4">Connect Gravatar Profile</h3>
      <p class="text-sm text-base-content mb-4">
        Enter your email to connect your Gravatar profile.
      </p>
      <input
        v-model="gravatarEmail"
        type="email"
        placeholder="Email address"
        class="input input-bordered w-full"
        :class="{ 'input-error': gravatarError }"
        @keyup.enter="connectGravatar"
        @keyup.esc="showGravatarModal = false"
      />
      <p v-if="gravatarError" class="text-error text-sm mt-2">{{ gravatarError }}</p>
      <div class="modal-action">
        <button class="btn btn-ghost" @click="showGravatarModal = false">Cancel</button>
        <button class="btn btn-primary" :disabled="!gravatarEmail" @click="connectGravatar">
          Connect
        </button>
      </div>
    </div>
    <div class="modal-backdrop" @click="showGravatarModal = false" />
  </div>
</template>
