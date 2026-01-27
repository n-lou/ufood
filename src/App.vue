<template>
  <div>
    <Header></Header>
    <Navigation></Navigation>
    <router-view class="p-3"></router-view>
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import Navigation from './components/Navigation.vue'
</script>

<style></style>
