<script setup>
import { ref } from 'vue'
const userImg = ref('https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp')
let isLogin = ref(true)
const login = () => {
  isLogin.value = !isLogin.value
} /*si true affiche logout si false affiche login*/
</script>
<template>
  <nav class="bg-base-200 text-primary">
    <div class="navbar bg-base-200 shadow-sm gap-6 inset-0">
      <div class="logo w-10 h-10">
        <img src="../assets/ufood.svg" alt="logo" />
      </div>
      <div class="flex-1">
        <ul class="flex items-center gap-6">
          <li>
            <router-link to="/">Accueil</router-link>
          </li>
          <li>
            <router-link to="/restaurant">Restaurant</router-link>
          </li>
          <li></li>
        </ul>
      </div>
      <div class="flex gap-2">
        <input
          type="text"
          placeholder="Search"
          class="input input-bordered border-black bg-base-100 w-24 md:w-auto"
        />
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
            <div class="w-10 rounded-full">
              <img alt="User Menu" :src="userImg" />
            </div>
          </div>
          <ul
            tabindex="-1"
            class="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a class="justify-between">
                <router-link to="/user">Profile utilisateur</router-link>
              </a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <a v-if="isLogin" @click="login">Logout</a>
              <a v-else @click="login">Login</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<style></style>
