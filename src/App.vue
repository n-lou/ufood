<script setup>
import Navigation from './components/Navigation.vue'
import Toast from '@/components/Toast.vue'
import { userStore } from '@/stores/userStore'
import { toastStore } from '@/stores/toastStore'
import Cookies from 'js-cookie'
import { onMounted } from 'vue'
import { getUserInfo } from '@/services/auth.service.js'
import { ref } from 'vue'

const isLoading = ref(true)

onMounted(async () => {
  const token = Cookies.get('token')
  if (token) {
    try {
      const response = await getUserInfo()
      userStore.setUser(response.data)
    } catch {
      Cookies.remove('token')
      userStore.clearUser()
    } finally {
      isLoading.value = false
    }
  } else {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="flex h-screen w-full items-center justify-center" v-if="isLoading">
    <span class="loading loading-ring loading-lg text-primary"></span>
  </div>
  <div v-else>
    <Toast :show="toastStore.show" :message="toastStore.message" @close="toastStore.hideToast()" />
    <Navigation v-if="userStore.isLoggedIn"></Navigation>
    <router-view></router-view>
  </div>
</template>
