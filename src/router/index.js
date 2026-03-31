import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Restaurant from '../pages/Restaurant.vue'
import User from '../pages/User.vue'
import Login from '../pages/Login.vue'
import { userStore } from '@/stores/userStore'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/restaurant',
    redirect: {
      name: 'Home',
    },
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/restaurant/:id',
    name: 'Restaurant',
    component: Restaurant,
    props: true,
    beforeEnter: (to) => {
      if (!to.params.id || to.params.id === 'undefined' || !to.params) {
        return { name: 'Home' }
      }
    },
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/user/:id',
    name: 'User',
    component: User,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      requiresAuth: false,
    },
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to) => {
  if (!userStore.isInitialized) {
    await userStore.fetchUser()
  }

  if (to.meta.requiresAuth && !userStore.getIsLoggedIn()) {
    return { name: 'Login' }
  }

  if (to.name === 'Login' && userStore.getIsLoggedIn()) {
    return { name: 'Home' }
  }

  return true
})

export default router
