import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Restaurant from '../pages/Restaurant.vue'
import User from '../pages/User.vue'
import Login from '../pages/Login.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/restaurant',
    redirect: {
      name: 'Home',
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
  },
  {
    path: '/user',
    name: 'User',
    component: User,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { hideNavbar: true },
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// router.beforeEach((to, from, next) => {
//   const isLoggedIn = !!Cookies.get('token')

//   if (to.path === '/login' && isLoggedIn) {
//     next({ name: 'home' }) // Redirect to home
//   } else {
//     next()
//   }
// })

export default router
