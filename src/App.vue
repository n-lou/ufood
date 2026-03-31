<script setup>
import Navigation from './components/Navigation.vue'
import Toast from '@/components/Toast.vue'
import { userStore } from '@/stores/userStore'
import { toastStore } from '@/stores/toastStore'
</script>

<template>
  <div class="flex h-screen w-full items-center justify-center" v-if="!userStore.isInitialized">
    <span class="loading loading-ring loading-lg text-primary"></span>
  </div>
  <div v-else>
    <Toast :show="toastStore.show" :message="toastStore.message" @close="toastStore.hideToast()" />
    <Navigation v-if="userStore.isLoggedIn"></Navigation>
    <router-view></router-view>
  </div>
</template>
